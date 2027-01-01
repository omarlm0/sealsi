import type { StoredRequest } from './requestStore'

export type RequestAudience = 'reseller' | 'professional' | 'individual'

const AUDIENCE_LABELS: Record<RequestAudience, readonly string[]> = {
  reseller: ['revendeur', 'موزع'],
  professional: ['professionnel', 'محترف'],
  individual: ['particulier', 'فرد'],
}

function normalizeLabel(value: string): string {
  return value
    .trim()
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[\u064b-\u065f\u0670\u0640]/g, '')
}

/**
 * Classifies a request by client profile for the dashboard:
 * - order `type` is localized, so labels from both site languages are matched;
 * - info requests already carry a stable `audience`.
 */
export function requestAudience(request: StoredRequest): RequestAudience | null {
  if (request.kind === 'info') {
    return request.details.audience === 'professional' ? 'professional' : 'reseller'
  }
  const type = normalizeLabel(request.details.type)
  if (!type) return null
  for (const audience of Object.keys(AUDIENCE_LABELS) as RequestAudience[]) {
    if (AUDIENCE_LABELS[audience].includes(type)) return audience
  }
  return null
}
