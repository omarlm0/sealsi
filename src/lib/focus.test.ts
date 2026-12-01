import { afterEach, describe, expect, it, vi } from 'vitest'
import { restoreFocus, selectAllText } from './focus'

/**
 * `restoreFocus` and `selectAllText` defer with a zero-delay timer so the
 * browser's own dialog focus restoration runs first. The tests provide a
 * synchronous `window.setTimeout` and assert the deferred action.
 */

afterEach(() => {
  vi.unstubAllGlobals()
})

function stubTimer() {
  const pending: Array<() => void> = []
  vi.stubGlobal('window', {
    setTimeout: (fn: () => void) => {
      pending.push(fn)
      return pending.length
    },
  })
  return {
    flush() {
      pending.splice(0).forEach((fn) => fn())
    },
  }
}

describe('focus helpers', () => {
  it('defers focus to the target, then focuses it', () => {
    const timer = stubTimer()
    const target = { focus: vi.fn() }

    restoreFocus(target)
    expect(target.focus).not.toHaveBeenCalled()

    timer.flush()
    expect(target.focus).toHaveBeenCalledOnce()
  })

  it('defers focus and selection for the recap textarea', () => {
    const timer = stubTimer()
    const target = { focus: vi.fn(), select: vi.fn() }

    selectAllText(target)
    expect(target.select).not.toHaveBeenCalled()

    timer.flush()
    expect(target.focus).toHaveBeenCalledOnce()
    expect(target.select).toHaveBeenCalledOnce()
  })

  it('is a no-op without a target', () => {
    const timer = stubTimer()
    expect(() => restoreFocus(null)).not.toThrow()
    expect(() => selectAllText(null)).not.toThrow()
    timer.flush()
  })
})
