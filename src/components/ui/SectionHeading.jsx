import Reveal from './Reveal'

/**
 * Consistent section header: small eyebrow, large display title, lede.
 * `titleAccent` is rendered in the brand gradient after the plain title.
 */
export default function SectionHeading({
  eyebrow,
  title,
  titleAccent,
  description,
  align = 'center',
  className = '',
}) {
  const centered = align === 'center'

  return (
    <div
      className={`${centered ? 'mx-auto max-w-3xl text-center' : 'max-w-2xl text-left'} ${className}`}
    >
      {eyebrow && (
        <Reveal>
          <span
            className={`inline-flex items-center gap-2 rounded-full border border-brand-100 bg-brand-50 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-brand-700 ${
              centered ? '' : ''
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-brand-400" aria-hidden="true" />
            {eyebrow}
          </span>
        </Reveal>
      )}

      <Reveal delay={0.06}>
        <h2 className="mt-5 text-3xl font-bold leading-[1.12] sm:text-4xl lg:text-[2.75rem]">
          {title}
          {titleAccent && (
            <>
              {' '}
              <span className="gradient-text">{titleAccent}</span>
            </>
          )}
        </h2>
      </Reveal>

      {description && (
        <Reveal delay={0.12}>
          <p
            className={`mt-5 text-base leading-relaxed text-muted sm:text-lg ${
              centered ? 'mx-auto max-w-2xl' : ''
            }`}
          >
            {description}
          </p>
        </Reveal>
      )}
    </div>
  )
}
