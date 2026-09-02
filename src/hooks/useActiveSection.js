import { useEffect, useState } from 'react'

/**
 * Scroll-spy for the navbar. Uses a single IntersectionObserver rather than
 * a scroll listener, so it costs nothing on the main thread while scrolling.
 *
 * @param {string[]} ids  section ids, in document order
 */
export function useActiveSection(ids) {
  const [active, setActive] = useState(ids[0])

  useEffect(() => {
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter(Boolean)

    if (!sections.length) return

    const visible = new Map()

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          visible.set(entry.target.id, entry.isIntersecting ? entry.intersectionRatio : 0)
        }
        // Pick the most-visible section, falling back to document order.
        let best = null
        let bestRatio = 0
        for (const id of ids) {
          const ratio = visible.get(id) ?? 0
          if (ratio > bestRatio) {
            bestRatio = ratio
            best = id
          }
        }
        if (best) setActive(best)
      },
      {
        // Bias the "active" band toward the upper half of the viewport,
        // which is where a reader's attention actually sits.
        rootMargin: '-20% 0px -55% 0px',
        threshold: [0, 0.15, 0.35, 0.6, 1],
      }
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [ids])

  return active
}
