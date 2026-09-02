/**
 * One button, three looks. Renders as <a> when `href` is given, otherwise
 * a real <button> — so keyboard and screen-reader semantics stay correct.
 */
const VARIANTS = {
  primary:
    'text-white shadow-lg shadow-brand-600/25 bg-[linear-gradient(100deg,#9333ea,#6366f1_55%,#3b82f6)] bg-[length:200%_100%] bg-left hover:bg-right hover:shadow-brand-500/40',
  secondary:
    'text-ink card card-hover hover:bg-page',
  ghost:
    'text-body border border-line bg-card hover:border-brand-500/60 hover:text-brand-700',
  whatsapp:
    'text-white bg-[#1f7a45] hover:bg-[#259553] shadow-lg shadow-emerald-900/30',
}

const SIZES = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-sm sm:px-6 sm:py-3 sm:text-[0.95rem]',
  lg: 'px-6 py-3 text-[0.95rem] sm:px-8 sm:py-4 sm:text-base',
}

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  href,
  className = '',
  icon: Icon,
  iconPosition = 'right',
  ...rest
}) {
  const classes = [
    'group relative inline-flex items-center justify-center gap-2 rounded-xl font-semibold',
    'transition-all duration-300 ease-out will-change-transform',
    'hover:-translate-y-0.5 active:translate-y-0',
    'disabled:pointer-events-none disabled:opacity-60',
    VARIANTS[variant],
    SIZES[size],
    className,
  ].join(' ')

  const content = (
    <>
      {Icon && iconPosition === 'left' && (
        <Icon className="h-[1.05em] w-[1.05em] shrink-0" aria-hidden="true" />
      )}
      <span>{children}</span>
      {Icon && iconPosition === 'right' && (
        <Icon
          className="h-[1.05em] w-[1.05em] shrink-0 transition-transform duration-300 group-hover:translate-x-0.5"
          aria-hidden="true"
        />
      )}
    </>
  )

  if (href) {
    const external = href.startsWith('http')
    return (
      <a
        href={href}
        className={classes}
        {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
        {...rest}
      >
        {content}
      </a>
    )
  }

  return (
    <button className={classes} {...rest}>
      {content}
    </button>
  )
}
