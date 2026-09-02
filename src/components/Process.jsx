import { useRef } from 'react'
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion'
import {
  ClipboardList, Code2, MessageSquare, PenTool, Rocket, ShieldCheck,
} from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { processSteps } from '../data/process'

const ICONS = { MessageSquare, ClipboardList, PenTool, Code2, ShieldCheck, Rocket }

export default function Process() {
  const trackRef = useRef(null)
  const reduce = useReducedMotion()

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ['start 70%', 'end 60%'],
  })
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="process" className="relative overflow-hidden py-24 sm:py-28 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_50%_10%,rgba(139,92,246,0.07),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Process"
          title="How I Turn Your Idea"
          titleAccent="Into Reality"
          description="A clear, predictable path from first conversation to a live product — so you always know what is happening and what comes next."
        />

        <div ref={trackRef} className="relative mt-16 lg:mt-20">
          {/* Vertical rail: left-aligned on mobile, centred on desktop */}
          <div
            className="pointer-events-none absolute bottom-0 top-0 left-[1.4375rem] w-px bg-line lg:left-1/2 lg:-translate-x-1/2"
            aria-hidden="true"
          >
            <motion.div
              style={reduce ? undefined : { scaleY: lineScale }}
              className="h-full w-full origin-top bg-[linear-gradient(180deg,#a855f7,#6366f1,#3b82f6)]"
            />
          </div>

          <ol className="space-y-8 lg:space-y-0">
            {processSteps.map((step, i) => {
              const Icon = ICONS[step.icon] ?? MessageSquare
              const isLeft = i % 2 === 0

              return (
                <li key={step.number} className="relative lg:grid lg:grid-cols-2 lg:gap-16 lg:py-6">
                  {/* Node */}
                  <span
                    className="absolute left-0 top-1 z-10 flex h-12 w-12 items-center justify-center rounded-full border border-line bg-card shadow-sm shadow-slate-900/5 lg:left-1/2 lg:top-1/2 lg:-translate-x-1/2 lg:-translate-y-1/2"
                    aria-hidden="true"
                  >
                    <Icon className="h-5 w-5 text-brand-600" />
                  </span>

                  {/* Card */}
                  <Reveal
                    delay={0.05}
                    y={16}
                    className={`pl-[4.5rem] lg:pl-0 ${
                      isLeft ? 'lg:col-start-1 lg:pr-4 lg:text-right' : 'lg:col-start-2 lg:pl-4'
                    }`}
                  >
                    <div className="card gradient-ring rounded-2xl p-5 transition-colors duration-300 hover:bg-page sm:p-6">
                      <div
                        className={`flex items-baseline gap-3 ${isLeft ? 'lg:justify-end' : ''}`}
                      >
                        <span className="font-display text-sm font-bold text-brand-600">
                          {step.number}
                        </span>
                        <span className="text-[0.68rem] font-semibold uppercase tracking-[0.16em] text-muted">
                          {step.subtitle}
                        </span>
                      </div>
                      <h3 className="mt-2 text-lg font-bold text-ink sm:text-xl">
                        {step.title}
                      </h3>
                      <p className="mt-2.5 text-sm leading-relaxed text-muted">
                        {step.description}
                      </p>
                    </div>
                  </Reveal>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
