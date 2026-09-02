import Counter from './ui/Counter'
import Reveal from './ui/Reveal'
import { achievements } from '../data/stats'

export default function Achievements() {
  return (
    <section aria-labelledby="achievements-heading" className="relative py-12 sm:py-16">
      <h2 id="achievements-heading" className="sr-only">
        Experience and achievements
      </h2>

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="card overflow-hidden rounded-4xl px-6 py-12 sm:px-10 sm:py-14">
          <dl className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4 lg:gap-6">
            {achievements.map((stat, i) => (
              <Reveal key={stat.label} delay={i * 0.08} className="text-center lg:text-left">
                <dd className="font-display text-4xl font-extrabold sm:text-5xl">
                  <Counter value={stat.value} suffix={stat.suffix} className="gradient-text" />
                </dd>
                <dt className="mt-2 text-sm font-semibold text-ink">{stat.label}</dt>
                <p className="mt-1.5 text-xs leading-relaxed text-muted">{stat.hint}</p>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </section>
  )
}
