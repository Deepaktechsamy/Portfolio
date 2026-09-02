import { motion, useReducedMotion } from 'framer-motion'
import { ArrowRight, Sparkles } from 'lucide-react'
import Aurora from './ui/Aurora'
import Button from './ui/Button'
import Counter from './ui/Counter'
import HeroVisual from './HeroVisual'
import { heroStats } from '../data/stats'
import { site } from '../data/site'

const TRUST = ['React', 'Next.js', 'WordPress', 'Custom Software']

export default function Hero() {
  const reduce = useReducedMotion()

  // Staggered entrance for the copy column.
  const container = {
    hidden: {},
    show: { transition: { staggerChildren: reduce ? 0 : 0.09, delayChildren: 0.05 } },
  }
  const item = reduce
    ? { hidden: {}, show: {} }
    : {
        hidden: { opacity: 0, y: 20 },
        show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.21, 0.47, 0.32, 0.98] } },
      }

  return (
    <section
      id="home"
      className="relative isolate overflow-hidden pt-28 pb-20 sm:pt-32 lg:pt-40 lg:pb-28"
    >
      <Aurora />
      <div className="pointer-events-none absolute inset-0 -z-10 grid-lines mask-fade-b opacity-60" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-[1.05fr_1fr] lg:gap-12 xl:gap-20">
          {/* ── Copy ── */}
          <motion.div variants={container} initial="hidden" animate="show" className="max-w-2xl">
            <motion.div variants={item}>
              <span className="inline-flex items-center gap-2 rounded-full border border-line bg-card px-3.5 py-1.5 text-xs font-medium text-body shadow-sm shadow-slate-900/5">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                {site.availability}
              </span>
            </motion.div>

            <motion.h1
              variants={item}
              className="mt-6 text-[2.1rem] font-bold leading-[1.08] [text-wrap:pretty] sm:text-5xl lg:text-[3.25rem]"
            >
              I Build <span className="gradient-text">Digital Experiences</span>
              <br className="hidden sm:block" /> That Grow Businesses.
            </motion.h1>

            <motion.p
              variants={item}
              className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg"
            >
              I design and develop fast, scalable and conversion-focused websites,
              WordPress solutions and custom software for startups and growing businesses.
            </motion.p>

            <motion.div variants={item} className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <Button href="#projects" size="lg" icon={ArrowRight}>
                View My Work
              </Button>
              <Button href="#contact" variant="secondary" size="lg" icon={Sparkles} iconPosition="left">
                Start a Project
              </Button>
            </motion.div>

            <motion.p variants={item} className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-muted">
              {TRUST.map((tech, i) => (
                <span key={tech} className="flex items-center gap-3">
                  {i > 0 && <span className="text-faint" aria-hidden="true">•</span>}
                  {tech}
                </span>
              ))}
            </motion.p>

            {/* ── Stats ── */}
            <motion.dl
              variants={item}
              className="mt-10 grid max-w-lg grid-cols-2 gap-x-6 gap-y-7 border-t border-line pt-8 sm:grid-cols-4 sm:gap-x-4"
            >
              {heroStats.map((stat) => (
                <div key={stat.label}>
                  <dt className="sr-only">{stat.label}</dt>
                  <dd>
                    <Counter
                      value={stat.value}
                      suffix={stat.suffix}
                      className="font-display text-2xl font-bold text-ink sm:text-[1.75rem]"
                    />
                    <span className="mt-1 block text-xs leading-snug text-muted">
                      {stat.label}
                    </span>
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          {/* ── Visual ── */}
          <div className="relative lg:pl-4">
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  )
}
