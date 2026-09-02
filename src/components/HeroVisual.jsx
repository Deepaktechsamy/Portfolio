import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from 'framer-motion'
import { Activity, ArrowUpRight, CheckCircle2, TrendingUp, Users } from 'lucide-react'

/* The code shown in the snippet card — kept as data so it's easy to change. */
const CODE = [
  [
    { t: 'const', c: 'text-brand-600' },
    { t: ' site', c: 'text-sky-700' },
    { t: ' = ', c: 'text-muted' },
    { t: 'await', c: 'text-brand-600' },
    { t: ' build', c: 'text-blue-700' },
    { t: '({', c: 'text-muted' },
  ],
  [
    { t: '  fast', c: 'text-body' },
    { t: ': ', c: 'text-muted' },
    { t: 'true', c: 'text-emerald-700' },
    { t: ',', c: 'text-muted' },
  ],
  [
    { t: '  seo', c: 'text-body' },
    { t: ': ', c: 'text-muted' },
    { t: "'optimised'", c: 'text-amber-700' },
    { t: ',', c: 'text-muted' },
  ],
  [
    { t: '  goal', c: 'text-body' },
    { t: ': ', c: 'text-muted' },
    { t: "'more customers'", c: 'text-amber-700' },
    { t: ',', c: 'text-muted' },
  ],
  [{ t: '})', c: 'text-muted' }],
]

const BARS = [38, 52, 44, 68, 58, 82, 74, 96]

/** Small helper: a card that floats and parallaxes with the pointer. */
function FloatCard({ children, className = '', depth = 1, x, y, delay = 0, float }) {
  const tx = useTransform(x, (v) => v * depth)
  const ty = useTransform(y, (v) => v * depth)

  return (
    <motion.div
      style={{ x: tx, y: ty }}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={className}
    >
      <div
        className={`h-full ${float ? 'animate-float' : ''}`}
        style={float ? { animationDelay: `${delay}s` } : undefined}
      >
        {children}
      </div>
    </motion.div>
  )
}

export default function HeroVisual() {
  const wrapRef = useRef(null)
  const reduce = useReducedMotion()

  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const x = useSpring(rawX, { stiffness: 90, damping: 22, mass: 0.6 })
  const y = useSpring(rawY, { stiffness: 90, damping: 22, mass: 0.6 })

  const handleMove = (e) => {
    if (reduce) return
    const rect = wrapRef.current?.getBoundingClientRect()
    if (!rect) return
    // Normalise pointer position to roughly ±10px of travel.
    rawX.set(((e.clientX - rect.left) / rect.width - 0.5) * 20)
    rawY.set(((e.clientY - rect.top) / rect.height - 0.5) * 20)
  }

  const reset = () => {
    rawX.set(0)
    rawY.set(0)
  }

  return (
    <div
      ref={wrapRef}
      onPointerMove={handleMove}
      onPointerLeave={reset}
      className="relative mx-auto w-full max-w-[34rem] lg:max-w-none"
      aria-hidden="true"
    >
      {/* glow behind the stack */}
      <div className="pointer-events-none absolute inset-x-6 top-10 -z-10 h-72 rounded-full bg-brand-300/40 blur-[90px]" />

      {/* ── Main analytics panel ── */}
      <FloatCard x={x} y={y} depth={0.5} delay={0.05} className="relative z-10">
        <div className="card gradient-ring rounded-3xl p-5 shadow-2xl shadow-slate-900/10 sm:p-6">
          <div className="flex items-start justify-between gap-4">
            <div>
              <div className="flex items-center gap-2">
                <p className="text-xs font-medium text-muted">Website Analytics</p>
                <span className="flex items-center gap-1.5 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[0.6rem] font-semibold text-emerald-700">
                  <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                  Live
                </span>
              </div>
              <p className="mt-1 font-display text-2xl font-bold text-ink sm:text-3xl">
                24,819
                <span className="ml-2 text-xs font-semibold text-emerald-600">+32.4%</span>
              </p>
              <p className="mt-1 text-[0.7rem] text-muted">Visitors · last 30 days</p>
            </div>
          </div>

          {/* bar chart */}
          <div className="mt-6 flex h-24 items-end gap-1.5 sm:gap-2">
            {BARS.map((h, i) => (
              <motion.div
                key={i}
                initial={{ height: 0 }}
                animate={{ height: `${h}%` }}
                transition={{
                  duration: reduce ? 0 : 0.7,
                  delay: reduce ? 0 : 0.35 + i * 0.06,
                  ease: [0.21, 0.47, 0.32, 0.98],
                }}
                className={`flex-1 rounded-t-md ${
                  i === BARS.length - 1
                    ? 'bg-[linear-gradient(180deg,#7c3aed,#2563eb)]'
                    : 'bg-slate-200'
                }`}
              />
            ))}
          </div>

          <div className="mt-4 grid grid-cols-3 gap-3 border-t border-line pt-4">
            {[
              { icon: Users, label: 'Leads', value: '312' },
              { icon: TrendingUp, label: 'Conv.', value: '4.8%' },
              { icon: Activity, label: 'Bounce', value: '21%' },
            ].map(({ icon: Icon, label, value }) => (
              <div key={label}>
                <div className="flex items-center gap-1.5 text-muted">
                  <Icon className="h-3 w-3" />
                  <span className="text-[0.65rem] font-medium">{label}</span>
                </div>
                <p className="mt-0.5 text-sm font-bold text-ink">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </FloatCard>

      {/* ── Revenue growth ── */}
      <FloatCard
        x={x}
        y={y}
        depth={2}
        delay={0.45}
        float
        className="absolute -right-1 -top-10 z-20 w-[9.5rem] sm:-right-5 sm:w-[10.5rem]"
      >
        <div className="card rounded-2xl p-4 shadow-xl shadow-slate-900/10">
          <div className="flex items-center justify-between">
            <p className="text-[0.65rem] font-medium text-muted">Revenue</p>
            <ArrowUpRight className="h-3.5 w-3.5 text-emerald-600" />
          </div>
          <p className="mt-1 font-display text-xl font-bold text-ink">₹8.4L</p>
          <svg viewBox="0 0 120 40" className="mt-2 h-10 w-full" preserveAspectRatio="none">
            <defs>
              <linearGradient id="revGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#7c3aed" stopOpacity="0.28" />
                <stop offset="1" stopColor="#7c3aed" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d="M0 34 20 28 40 30 60 18 80 22 100 10 120 4 120 40 0 40z" fill="url(#revGrad)" />
            <motion.path
              d="M0 34 20 28 40 30 60 18 80 22 100 10 120 4"
              fill="none" stroke="#7c3aed" strokeWidth="2"
              strokeLinecap="round" strokeLinejoin="round"
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              transition={{ duration: reduce ? 0 : 1.2, delay: reduce ? 0 : 0.7, ease: 'easeOut' }}
            />
          </svg>
          <p className="text-[0.62rem] text-emerald-600">+18% vs last quarter</p>
        </div>
      </FloatCard>

      {/* ── Score + code, side by side below the main panel ── */}
      <div className="mt-4 flex flex-col gap-4 sm:flex-row sm:items-stretch">
        {/* ── Performance score ── */}
        <FloatCard
          x={x}
          y={y}
          depth={1.5}
          delay={0.3}
          float
          className="z-20 shrink-0 sm:w-[11rem]"
        >
          <div className="card h-full rounded-2xl p-4 shadow-xl shadow-slate-900/10">
            <p className="text-[0.65rem] font-medium text-muted">Performance Score</p>
            <div className="mt-3 flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0">
                <svg viewBox="0 0 36 36" className="h-full w-full -rotate-90">
                  <circle cx="18" cy="18" r="15.5" fill="none" stroke="rgb(15 23 42 / 0.08)" strokeWidth="3.5" />
                  <motion.circle
                    cx="18" cy="18" r="15.5" fill="none"
                    stroke="url(#scoreGrad)" strokeWidth="3.5" strokeLinecap="round"
                    strokeDasharray="97.4"
                    initial={{ strokeDashoffset: 97.4 }}
                    animate={{ strokeDashoffset: 97.4 * 0.02 }}
                    transition={{ duration: reduce ? 0 : 1.4, delay: reduce ? 0 : 0.6, ease: 'easeOut' }}
                  />
                  <defs>
                    <linearGradient id="scoreGrad" x1="0" y1="0" x2="1" y2="1">
                      <stop offset="0" stopColor="#4ade80" />
                      <stop offset="1" stopColor="#22d3ee" />
                    </linearGradient>
                  </defs>
                </svg>
                <span className="absolute inset-0 flex items-center justify-center font-display text-sm font-bold text-ink">
                  98
                </span>
              </div>
              <div className="space-y-1">
                {['LCP 1.2s', 'CLS 0.00', 'INP 62ms'].map((m) => (
                  <p key={m} className="flex items-center gap-1 text-[0.62rem] text-muted">
                    <CheckCircle2 className="h-2.5 w-2.5 text-emerald-600" />
                    {m}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </FloatCard>
        {/* ── Code snippet ── */}
        <FloatCard
          x={x}
          y={y}
          depth={1.1}
          delay={0.55}
          float
          className="min-w-0 flex-1"
        >
          <div className="card relative h-full rounded-2xl p-4 pt-9 shadow-xl shadow-slate-900/10">
            <div className="absolute left-4 top-3.5 flex gap-1.5">
              {['bg-red-400', 'bg-amber-400', 'bg-emerald-400'].map((cn) => (
                <span key={cn} className={`h-2 w-2 rounded-full ${cn}`} />
              ))}
            </div>
            <pre className="overflow-hidden font-mono text-[0.62rem] leading-[1.7] sm:text-[0.68rem]">
              <code>
                {CODE.map((line, i) => (
                  <div key={i}>
                    {line.map((tok, j) => (
                      <span key={j} className={tok.c}>
                        {tok.t}
                      </span>
                    ))}
                  </div>
                ))}
              </code>
            </pre>
          </div>
        </FloatCard>
      </div>

      {/* ── Projects pill ── */}
      <FloatCard
        x={x}
        y={y}
        depth={2.4}
        delay={0.65}
        float
        className="absolute -bottom-4 right-0 z-30 sm:-right-4"
      >
        <div className="card flex items-center gap-2.5 rounded-full px-3.5 py-2 shadow-xl shadow-slate-900/10">
          <span className="flex -space-x-1.5">
            {['from-brand-500 to-blue-500', 'from-blue-500 to-cyan-400', 'from-fuchsia-500 to-brand-500'].map((g) => (
              <span key={g} className={`h-5 w-5 rounded-full border-2 border-white bg-gradient-to-br ${g}`} />
            ))}
          </span>
          <span className="text-[0.65rem] font-semibold text-body">
            8 projects <span className="text-muted">shipped</span>
          </span>
        </div>
      </FloatCard>
    </div>
  )
}
