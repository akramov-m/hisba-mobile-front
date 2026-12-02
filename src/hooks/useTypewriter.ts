import { useCallback, useEffect, useRef, useState } from 'react'
import { AccessibilityInfo } from 'react-native'
import { AI_TYPEWRITER_MAX_DURATION_MS, AI_TYPEWRITER_MIN_CHARS_PER_SECOND } from '~/constants/ai-chat'

/**
 * Reveals `total` characters one frame at a time, like a chat assistant typing (web: useTypewriter).
 * Speed: at least AI_TYPEWRITER_MIN_CHARS_PER_SECOND, faster for long texts so they end within AI_TYPEWRITER_MAX_DURATION_MS.
 * Disabled, or with "Reduce motion" on, everything is shown at once. `finish()` skips to the end.
 */
export function useTypewriter(total: number, enabled: boolean, onDone: () => void) {
  const [shown, setShown] = useState(enabled ? 0 : total)
  const frame = useRef<number | null>(null)
  const doneRef = useRef(onDone)
  doneRef.current = onDone

  const stop = useCallback(() => {
    if (frame.current !== null) {
      cancelAnimationFrame(frame.current)
      frame.current = null
    }
  }, [])

  const finish = useCallback(() => {
    stop()
    setShown(total)
    doneRef.current()
  }, [stop, total])

  useEffect(() => {
    if (!enabled) {
      stop()
      setShown(total)
      return
    }

    let cancelled = false
    const charsPerSecond = Math.max(AI_TYPEWRITER_MIN_CHARS_PER_SECOND, (total * 1000) / AI_TYPEWRITER_MAX_DURATION_MS)

    AccessibilityInfo.isReduceMotionEnabled().then((reduceMotion) => {
      if (cancelled) return
      if (reduceMotion) {
        finish()
        return
      }
      const startedAt = Date.now()
      const step = () => {
        const next = Math.min(total, Math.floor(((Date.now() - startedAt) / 1000) * charsPerSecond))
        setShown(next)
        if (next >= total) {
          frame.current = null
          doneRef.current()
          return
        }
        frame.current = requestAnimationFrame(step)
      }
      frame.current = requestAnimationFrame(step)
    })

    return () => {
      cancelled = true
      stop()
    }
  }, [enabled, total, stop, finish])

  return { shown, typing: shown < total, finish }
}
