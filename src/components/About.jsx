import { ArrowRight, Check } from 'lucide-react'
import Aurora from './ui/Aurora'
import Button from './ui/Button'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { aboutBadges } from '../data/techStack'

const EXPERTISE = [
  'React & Next.js development',
  'WordPress development',
  'Custom website development',
  'Business software & dashboards',
  'Responsive UI development',
  'Performance optimization',
]

/* Decorative "workspace" visual — an editor + terminal, drawn in markup so
   there is no image to download and nothing to shift the layout. */
function WorkspaceVisual() {
  const files = ['index.jsx', 'Hero.jsx', 'api.js']
  return (
    <div className="relative" aria-hidden="true">
      <div className="pointer-events-none absolute -inset-6 -z-10 rounded-[2.5rem] bg-brand-600/15 blur-3xl" />

      <div className="card overflow-hidden rounded-3xl shadow-2xl shadow-slate-900/10">
        {/* editor tab bar */}
        <div className="flex items-center gap-2 border-b border-line bg-card px-4 py-3">
          <span className="flex gap-1.5">
            {['bg-red-400', 'bg-amber-400', 'bg-emerald-400'].map((c) => (
              <span key={c} className={`h-2.5 w-2.5 rounded-full ${c}`} />
            ))}
          </span>
          <div className="ml-3 flex gap-1 overflow-hidden">
            {files.map((f, i) => (
              <span
                key={f}
                className={`whitespace-nowrap rounded-md px-2.5 py-1 font-mono text-[0.65rem] ${
                  i === 0 ? 'bg-soft text-body' : 'text-muted'
                }`}
              >
                {f}
              </span>
            ))}
          </div>
        </div>

        {/* code body */}
        <div className="grid grid-cols-[auto_1fr] gap-x-4 px-4 py-5 font-mono text-[0.68rem] leading-[1.85] sm:text-xs">
          <div className="select-none space-y-0 text-right text-faint">
            {Array.from({ length: 9 }, (_, i) => (
              <div key={i}>{i + 1}</div>
            ))}
          </div>
          <div className="space-y-0 overflow-hidden">
            <div><span className="text-brand-600">export default function</span> <span className="text-blue-700">Business</span><span className="text-muted">() {'{'}</span></div>
            <div className="pl-4"><span className="text-brand-600">const</span> <span className="text-sky-700">goals</span> <span className="text-muted">= [</span></div>
            <div className="pl-8"><span className="text-amber-700">&apos;more enquiries&apos;</span><span className="text-muted">,</span></div>
            <div className="pl-8"><span className="text-amber-700">&apos;faster pages&apos;</span><span className="text-muted">,</span></div>
            <div className="pl-8"><span className="text-amber-700">&apos;better conversion&apos;</span><span className="text-muted">,</span></div>
            <div className="pl-4"><span className="text-muted">]</span></div>
            <div className="pl-4"><span className="text-brand-600">return</span> <span className="text-blue-700">ship</span><span className="text-muted">(</span><span className="text-sky-700">goals</span><span className="text-muted">)</span></div>
            <div><span className="text-muted">{'}'}</span></div>
            <div><span className="text-muted">{/* built for growth */}</span></div>
          </div>
        </div>

        {/* terminal strip */}
        <div className="border-t border-line bg-page px-4 py-3 font-mono text-[0.65rem]">
          <p className="text-muted">
            <span className="text-emerald-600">➜</span> npm run build
          </p>
          <p className="mt-1 text-muted">
            ✓ built in <span className="text-brand-600">1.24s</span>
            <span className="ml-2 text-emerald-600">· 0 errors</span>
          </p>
        </div>
      </div>

      {/* floating badge */}
      <div className="card animate-float-slow absolute -bottom-5 right-4 rounded-2xl px-4 py-3 shadow-xl shadow-slate-900/10 sm:-right-6">
        <p className="font-display text-lg font-bold text-ink">4+ yrs</p>
        <p className="text-[0.65rem] text-muted">building for the web</p>
      </div>
    </div>
  )
}

export default function About() {
  return (
    <section id="about" className="relative isolate overflow-hidden py-24 sm:py-28 lg:py-32">
      <Aurora variant="subtle" />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="grid items-center gap-16 lg:grid-cols-2 lg:gap-20">
          <div className="order-2 lg:order-1">
            <WorkspaceVisual />
          </div>

          <div className="order-1 lg:order-2">
            <SectionHeading
              align="left"
              eyebrow="About Me"
              title="Turning Ideas Into"
              titleAccent="Powerful Digital Products"
              description="I help startups, entrepreneurs and established businesses turn ideas into fast, modern and reliable digital products — from a simple business website to a custom software platform."
            />

            <Reveal delay={0.16}>
              <p className="mt-5 max-w-xl leading-relaxed text-muted">
                The focus is always the same: clean design, real performance, code that
                scales, and a result that measurably helps the business. You get a
                developer who asks about your customers before asking about your colour
                palette.
              </p>
            </Reveal>

            <Reveal delay={0.22}>
              <ul className="mt-8 grid gap-3 sm:grid-cols-2">
                {EXPERTISE.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-body">
                    <span className="mt-0.5 flex h-4.5 w-4.5 shrink-0 items-center justify-center rounded-full bg-brand-500/15">
                      <Check className="h-3 w-3 text-brand-600" aria-hidden="true" />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.28}>
              <ul className="mt-8 flex flex-wrap gap-2" aria-label="Technologies I work with">
                {aboutBadges.map((badge) => (
                  <li
                    key={badge}
                    className="rounded-lg border border-line bg-card px-3 py-1.5 text-xs font-medium text-muted transition-colors duration-200 hover:border-brand-400/40 hover:text-brand-700"
                  >
                    {badge}
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal delay={0.34}>
              <div className="mt-10">
                <Button href="#process" variant="secondary" icon={ArrowRight}>
                  More About Me
                </Button>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  )
}
