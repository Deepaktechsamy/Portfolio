import { useCallback, useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Info, Quote, Star } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { testimonials, testimonialsArePlaceholders } from '../data/testimonials'

const AUTOPLAY_MS = 7000

export default function Testimonials() {
  const [[index, direction], setState] = useState([0, 0])
  const [paused, setPaused] = useState(false)
  const reduce = useReducedMotion()
  const count = testimonials.length

  const go = useCallback(
    (dir) => setState(([i]) => [(i + dir + count) % count, dir]),
    [count]
  )

  // Gentle autoplay; pauses on hover, focus, or reduced-motion preference.
  useEffect(() => {
    if (paused || reduce || count < 2) return
    const id = setInterval(() => go(1), AUTOPLAY_MS)
    return () => clearInterval(id)
  }, [paused, reduce, count, go])

  const active = testimonials[index]

  const variants = {
    enter: (dir) => (reduce ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? 48 : -48 }),
    center: { opacity: 1, x: 0 },
    exit: (dir) => (reduce ? { opacity: 0 } : { opacity: 0, x: dir > 0 ? -48 : 48 }),
  }

  return (
    <section aria-labelledby="testimonials-heading" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What Clients"
          titleAccent="Say"
          description="Feedback from the businesses I have built for."
        />

        {testimonialsArePlaceholders && (
          <Reveal delay={0.08}>
            <p className="mx-auto mt-6 flex max-w-2xl items-start gap-2.5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-xs leading-relaxed text-amber-900">
              <Info className="mt-0.5 h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                <strong className="font-semibold">Placeholder content.</strong> These
                reviews are samples for layout only — no real client wrote them. Replace
                them in <code className="font-mono">src/data/testimonials.js</code> (and set{' '}
                <code className="font-mono">testimonialsArePlaceholders</code> to{' '}
                <code className="font-mono">false</code>) before publishing.
              </span>
            </p>
          </Reveal>
        )}

        <Reveal delay={0.12}>
          <div
            className="relative mx-auto mt-12 max-w-3xl"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocusCapture={() => setPaused(true)}
            onBlurCapture={() => setPaused(false)}
          >
            <div className="card relative overflow-hidden rounded-3xl px-6 py-10 sm:px-12 sm:py-12">
              <Quote
                className="pointer-events-none absolute -right-2 -top-2 h-24 w-24 text-brand-100"
                aria-hidden="true"
              />

              {/* Fixed min-height keeps the card from resizing between slides */}
              <div className="relative min-h-[15rem] sm:min-h-[13rem]">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.blockquote
                    key={active.id}
                    custom={direction}
                    variants={variants}
                    initial="enter"
                    animate="center"
                    exit="exit"
                    transition={{ duration: reduce ? 0.15 : 0.4, ease: [0.21, 0.47, 0.32, 0.98] }}
                    className="flex h-full flex-col"
                  >
                    <div className="flex gap-1" aria-label={`Rated ${active.rating} out of 5`}>
                      {Array.from({ length: 5 }, (_, i) => (
                        <Star
                          key={i}
                          className={`h-4 w-4 ${
                            i < active.rating ? 'fill-amber-400 text-amber-400' : 'text-slate-300'
                          }`}
                          aria-hidden="true"
                        />
                      ))}
                    </div>

                    <p className="mt-5 flex-1 text-base leading-relaxed text-body sm:text-lg">
                      &ldquo;{active.quote}&rdquo;
                    </p>

                    <footer className="mt-7 flex items-center gap-3.5">
                      <span
                        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[linear-gradient(140deg,#9333ea,#3b82f6)] text-sm font-bold text-white"
                        aria-hidden="true"
                      >
                        {active.initials}
                      </span>
                      <div>
                        <cite className="block text-sm font-semibold not-italic text-ink">
                          {active.name}
                        </cite>
                        <span className="text-xs text-muted">
                          {active.role} · {active.company}
                        </span>
                      </div>
                    </footer>
                  </motion.blockquote>
                </AnimatePresence>
              </div>
            </div>

            {/* Controls */}
            <div className="mt-6 flex items-center justify-center gap-4">
              <button
                type="button"
                onClick={() => go(-1)}
                aria-label="Previous testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-body transition-colors hover:border-brand-400/40 hover:text-ink"
              >
                <ChevronLeft className="h-4.5 w-4.5" aria-hidden="true" />
              </button>

              <div className="flex items-center gap-2">
                {testimonials.map((t, i) => (
                  <button
                    key={t.id}
                    type="button"
                    onClick={() => setState([i, i > index ? 1 : -1])}
                    aria-label={`Go to testimonial ${i + 1}`}
                    aria-current={i === index}
                    className={`h-2 rounded-full transition-all duration-300 ${
                      i === index ? 'w-7 bg-brand-600' : 'w-2 bg-slate-300 hover:bg-slate-400'
                    }`}
                  />
                ))}
              </div>

              <button
                type="button"
                onClick={() => go(1)}
                aria-label="Next testimonial"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-line bg-card text-body transition-colors hover:border-brand-400/40 hover:text-ink"
              >
                <ChevronRight className="h-4.5 w-4.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  )
}
