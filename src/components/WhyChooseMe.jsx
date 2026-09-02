import { Code2, Gauge, LifeBuoy, Puzzle, Smartphone, Target } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { whyMe } from '../data/whyMe'

const ICONS = { Target, Code2, Gauge, Smartphone, Puzzle, LifeBuoy }

export default function WhyChooseMe() {
  return (
    <section aria-labelledby="why-heading" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Why Work With Me"
          title="More Than Just"
          titleAccent="Development"
          description="You are not hiring lines of code. You are hiring someone who cares whether the thing works, loads fast, and brings in business."
        />

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {whyMe.map((reason, i) => {
            const Icon = ICONS[reason.icon] ?? Target
            return (
              <Reveal as="li" key={reason.title} delay={(i % 3) * 0.08}>
                <div className="group card gradient-ring h-full rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-page sm:p-7">
                  <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[linear-gradient(140deg,#f3e8ff,#e0edff)] ring-1 ring-brand-100 transition-transform duration-300 group-hover:scale-105">
                    <Icon className="h-5 w-5 text-brand-600" aria-hidden="true" />
                  </span>
                  <h3 className="mt-5 text-base font-bold text-ink sm:text-lg">{reason.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-muted">
                    {reason.description}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
