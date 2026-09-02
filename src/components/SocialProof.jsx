import Reveal from './ui/Reveal'

/**
 * Thin trust strip under the hero. The marquee duplicates its children so
 * the CSS translate loop is seamless; it is hidden from screen readers
 * because the same words appear in the Tech Stack section.
 */
const CAPABILITIES = [
  'Custom Website Development',
  'React & Next.js',
  'WordPress Development',
  'E-commerce',
  'Business Software',
  'Landing Pages',
  'Performance Optimization',
  'Maintenance & Support',
]

export default function SocialProof() {
  return (
    <section aria-labelledby="social-proof-heading" className="border-y border-line bg-card py-10">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <Reveal>
          <h2
            id="social-proof-heading"
            className="text-center font-sans text-xs font-semibold uppercase tracking-[0.22em] text-muted"
          >
            Helping businesses build a stronger digital presence
          </h2>
        </Reveal>
      </div>

      <div className="mask-fade-x mt-7 overflow-hidden" aria-hidden="true">
        <div className="flex w-max animate-marquee gap-3 pr-3">
          {[0, 1].map((copy) => (
            <div key={copy} className="flex shrink-0 gap-3">
              {CAPABILITIES.map((item) => (
                <span
                  key={item}
                  className="whitespace-nowrap rounded-full border border-line bg-page px-5 py-2 text-sm font-medium text-body"
                >
                  {item}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
