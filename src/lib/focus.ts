/**
 * Focus helpers used when a native <dialog> closes.
 *
 * The native `close` event fires after the dialog leaves the top layer, but the
 * browser also restores focus on its own. A zero-delay timer lets that default
 * restoration run first and then moves focus where we want it. A timer is used
 * instead of `requestAnimationFrame` because animation frames are paused in
 * background tabs, which would silently drop the focus move.
 */
type Focusable = { focus: () => void }
type Selectable = Focusable & { select: () => void }

function defer(action: () => void): void {
  if (typeof window !== 'undefined' && typeof window.setTimeout === 'function') {
    window.setTimeout(action, 0)
    return
  }
  action()
}

export function restoreFocus(target: Focusable | null): void {
  if (!target) return
  defer(() => target.focus())
}

export function selectAllText(target: Selectable | null): void {
  if (!target) return
  defer(() => {
    target.focus()
    target.select()
  })
}
