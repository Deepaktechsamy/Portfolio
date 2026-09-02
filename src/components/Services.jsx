import {
  ArrowUpRight, Code2, Cpu, Gauge, Globe, Layers, PenTool, ShoppingCart, Wrench,
} from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { services } from '../data/services'

/* Maps the `icon` string in data/services.js to a real component. */
const ICONS = { Globe, Code2, Layers, PenTool, Cpu, ShoppingCart, Gauge, Wrench }

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Services"
          title="Everything You Need to Build Your"
          titleAccent="Digital Presence"
          description="From a first business website to the custom software that runs your operations — delivered end to end, by one developer who stays accountable for the result."
        />

        <ul className="mt-16 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((service, i) => {
            const Icon = ICONS[service.icon] ?? Globe
            return (
              <Reveal
                as="li"
                key={service.number}
                delay={(i % 3) * 0.08}
                className="group relative"
              >
                <div className="card gradient-ring relative flex h-full flex-col overflow-hidden rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1.5 hover:bg-page sm:p-7">
                  {/* hover glow */}
                  <div
                    className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-brand-500/20 opacity-0 blur-3xl transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />

                  <div className="flex items-start justify-between gap-4">
                    <span className="flex h-12 w-12 items-center justify-center rounded-xl border border-line bg-[linear-gradient(140deg,#f3e8ff,#e0edff)] transition-transform duration-300 group-hover:scale-105">
                      <Icon className="h-5.5 w-5.5 text-brand-600" aria-hidden="true" />
                    </span>
                    <span className="font-display text-2xl font-bold text-ink/[0.07] transition-colors duration-300 group-hover:text-brand-600/40">
                      {service.number}
                    </span>
                  </div>

                  <h3 className="mt-6 text-lg font-bold text-ink sm:text-xl">
                    {service.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">
                    {service.description}
                  </p>

                  <ul className="mt-5 flex flex-wrap gap-1.5">
                    {service.highlights.map((h) => (
                      <li
                        key={h}
                        className="rounded-md border border-line bg-card px-2 py-1 text-[0.68rem] font-medium text-muted"
                      >
                        {h}
                      </li>
                    ))}
                  </ul>

                  <a
                    href="#contact"
                    className="mt-auto inline-flex items-center gap-1.5 self-start pt-6 text-sm font-semibold text-brand-600 transition-colors hover:text-brand-700"
                  >
                    Learn More
                    <ArrowUpRight
                      className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> about {service.title}</span>
                  </a>
                </div>
              </Reveal>
            )
          })}
        </ul>
      </div>
    </section>
  )
}
