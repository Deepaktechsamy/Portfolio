import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

/**
 * Counts up to `value` the first time it scrolls into view.
 * Renders the final value immediately for reduced-motion users, and uses
 * a single rAF loop rather than an interval so it stays frame-accurate.
 */
export default function Counter({
  value,
  suffix = '',
  prefix = '',
  duration = 1600,
  className = '',
}) {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '0px 0px -60px 0px' })
  const reduce = useReducedMotion()
  const [display, setDisplay] = useState(0)
  const decimals = String(value).includes('.') ? 1 : 0

  useEffect(() => {
    if (!inView) return
    if (reduce) {
      setDisplay(value)
      return
    }

    let frame
    const start = performance.now()
    // easeOutExpo — fast start, gentle settle
    const ease = (t) => (t === 1 ? 1 : 1 - Math.pow(2, -10 * t))

    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1)
      setDisplay(value * ease(progress))
      if (progress < 1) frame = requestAnimationFrame(tick)
    }

    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [inView, value, duration, reduce])

  return (
    <span ref={ref} className={className}>
      {prefix}
      {display.toFixed(decimals)}
      {suffix}
    </span>
  )
}
