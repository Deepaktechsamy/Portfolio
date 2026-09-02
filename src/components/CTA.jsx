import { ArrowRight } from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'
import Button from './ui/Button'
import Reveal from './ui/Reveal'
import { whatsappLink } from '../data/site'

export default function CTA() {
  return (
    <section aria-labelledby="cta-heading" className="relative py-12 sm:py-16">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="relative isolate overflow-hidden rounded-4xl border border-white/10 bg-[linear-gradient(150deg,#0d0a2b,#0a1030_45%,#08132e)] px-6 py-16 text-center sm:px-12 sm:py-20">
          {/* layered background */}
          <div className="pointer-events-none absolute inset-0 -z-10 grid-lines-dark opacity-40" aria-hidden="true" />
          <div
            className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-[36rem] max-w-full -translate-x-1/2 rounded-full bg-brand-600/30 blur-[110px]"
            aria-hidden="true"
          />
          <div
            className="pointer-events-none absolute -bottom-28 right-0 -z-10 h-64 w-64 rounded-full bg-blue-600/25 blur-[100px]"
            aria-hidden="true"
          />

          <Reveal>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-300">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Taking new projects
            </span>
          </Reveal>

          <Reveal delay={0.06}>
            <h2 id="cta-heading" className="mx-auto mt-6 max-w-3xl text-3xl font-bold leading-[1.12] text-white sm:text-4xl lg:text-5xl">
              Have a Project in Mind?
              <br />
              Let&apos;s <span className="gradient-text-on-dark">Build Something Great.</span>
            </h2>
          </Reveal>

          <Reveal delay={0.12}>
            <p className="mx-auto mt-6 max-w-2xl leading-relaxed text-slate-400 sm:text-lg">
              Whether you need a business website, a WordPress build, a React application
              or custom software — tell me about your idea and I&apos;ll help you turn it
              into a fast, modern and scalable digital product.
            </p>
          </Reveal>

          <Reveal delay={0.18}>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-3 sm:gap-4">
              <Button href="#contact" size="lg" icon={ArrowRight}>
                Start Your Project
              </Button>
              <Button
                href={whatsappLink()}
                variant="whatsapp"
                size="lg"
                icon={FaWhatsapp}
                iconPosition="left"
              >
                WhatsApp Me
              </Button>
            </div>
          </Reveal>

          <Reveal delay={0.24}>
            <p className="mt-8 text-sm text-slate-500">
              Free consultation · Fixed quote before work starts · Replies within 24 hours
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
