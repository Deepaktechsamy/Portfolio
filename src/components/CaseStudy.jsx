import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import Button from './ui/Button'
import Reveal from './ui/Reveal'
import { caseStudy } from '../data/process'

export default function CaseStudy() {
  const trackRef = useRef(null)
  const reduce = useReducedMotion()

  // The connecting line fills as the block scrolls through the viewport.
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 75%', 'end 55%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section aria-labelledby="case-study-heading" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="card relative overflow-hidden rounded-4xl px-6 py-14 sm:px-10 sm:py-16 lg:px-14">
          {/* ambient glow */}
          <div
            className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand-600/20 blur-[100px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-blue-600/15 blur-[100px]"
            aria-hidden="true"
          />

          <div className="relative grid gap-12 lg:grid-cols-[1fr_auto] lg:items-end lg:gap-16">
            <div className="max-w-2xl">
              <Reveal>
                <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-600">
                  <span className="h-1.5 w-1.5 rounded-full bg-brand-400" aria-hidden="true" />
                  {caseStudy.eyebrow}
                </span>
              </Reveal>
              <Reveal delay={0.06}>
                <h2 id="case-study-heading" className="mt-5 text-3xl font-bold sm:text-4xl lg:text-[2.75rem]">
                  From Idea to <span className="gradient-text">Production</span>
                </h2>
              </Reveal>
              <Reveal delay={0.12}>
                <p className="mt-5 leading-relaxed text-muted sm:text-lg">
                  {caseStudy.description}
                </p>
              </Reveal>
            </div>

            <Reveal delay={0.18}>
              <dl className="grid grid-cols-3 gap-6 sm:gap-10 lg:text-right">
                {caseStudy.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="sr-only">{metric.label}</dt>
                    <dd>
                      <span className="font-display text-2xl font-bold text-ink sm:text-3xl">
                        {metric.value}
                        <span className="text-base text-brand-600">{metric.suffix}</span>
                      </span>
                      <span className="mt-1 block text-xs leading-snug text-muted">
                        {metric.label}
                      </span>
                    </dd>
                  </div>
                ))}
              </dl>
              {caseStudy.metricsNote && (
                <p className="mt-3 text-xs text-muted lg:text-right">
                  {caseStudy.metricsNote}
                </p>
              )}
            </Reveal>
          </div>

          {/* ── Stepper ── */}
          <div ref={trackRef} className="relative mt-16">
            {/* rail (desktop only) */}
            <div
              className="pointer-events-none absolute left-0 right-0 top-6 hidden h-px bg-soft lg:block"
              aria-hidden="true"
            >
              <motion.div
                style={reduce ? undefined : { scaleX: lineScale }}
                className="h-full origin-left bg-[linear-gradient(90deg,#a855f7,#6366f1,#3b82f6)]"
              />
            </div>

            <ol className="grid gap-8 sm:grid-cols-2 lg:grid-cols-6 lg:gap-5">
              {caseStudy.steps.map((step, i) => (
                <Reveal as="li" key={step.number} delay={i * 0.07} className="relative">
                  <span className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-card font-display text-sm font-bold text-brand-600 lg:h-12 lg:w-12">
                    {step.number}
                  </span>
                  <h3 className="mt-4 text-base font-bold text-ink">{step.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted lg:text-[0.82rem]">
                    {step.description}
                  </p>
                </Reveal>
              ))}
            </ol>
          </div>

          <Reveal delay={0.1}>
            <div className="mt-12 flex flex-wrap items-center gap-4 border-t border-line pt-8">
              <Button href="#contact" icon={ArrowRight}>
                Start Your Project
              </Button>
              <p className="text-sm text-muted">
                Typical turnaround: <span className="text-body">2–3 weeks</span> for a business website.
              </p>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
