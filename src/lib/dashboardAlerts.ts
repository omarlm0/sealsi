import type { Copy } from '../i18n/copy'
import { requestAudience } from './requestAudience'
import type { StoredRequest } from './requestStore'

/** Returns requests whose reference was not present in the previous snapshot. */
export function findNewRequests(
  known: ReadonlySet<string>,
  incoming: StoredRequest[],
): StoredRequest[] {
  return incoming.filter((request) => !known.has(request.reference))
}

/** Kind + client profile label shown on dashboard cards and alerts. */
export function describeRequestKind(request: StoredRequest, copy: Copy): string {
  const d = copy.dashboard
  const kind = request.kind === 'order' ? d.kindOrder : d.kindInfo
  const audience = requestAudience(request)
  return audience ? `${kind} · ${d.typeLabels[audience]}` : kind
}

/** Short description used in the in-dashboard banner and browser notification. */
export function describeRequest(request: StoredRequest, copy: Copy): string {
  const kind = describeRequestKind(request, copy)
  if (request.kind === 'order') {
    return `${kind} · ${copy.dashboard.cartons(request.details.cartons)}`
  }
  return kind
}

export function requestClientName(request: StoredRequest): string {
  return (
    request.details.name.trim() ||
    request.details.company.trim() ||
    request.reference
  )
}

/**
 * Plays a short two-tone chime using the Web Audio API. Fails silently when
 * audio is unavailable or blocked by the browser's autoplay policy.
 */
export function playAlertTone(): void {
  if (typeof window === 'undefined') return
  const AudioContextCtor = window.AudioContext
  if (!AudioContextCtor) return
  try {
    const context = new AudioContextCtor()
    const now = context.currentTime
    const tones = [880, 1318.5]
    tones.forEach((frequency, index) => {
      const oscillator = context.createOscillator()
      const gain = context.createGain()
      oscillator.type = 'sine'
      oscillator.frequency.value = frequency
      const start = now + index * 0.16
      gain.gain.setValueAtTime(0.0001, start)
      gain.gain.exponentialRampToValueAtTime(0.18, start + 0.02)
      gain.gain.exponentialRampToValueAtTime(0.0001, start + 0.22)
      oscillator.connect(gain)
      gain.connect(context.destination)
      oscillator.start(start)
      oscillator.stop(start + 0.24)
    })
    window.setTimeout(() => {
      void context.close().catch(() => {})
    }, 900)
  } catch {
    // Audio is a nice-to-have; never block the alert on it.
  }
}
