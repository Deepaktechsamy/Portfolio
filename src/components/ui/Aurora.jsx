/**
 * Decorative background glow. Purely presentational, pointer-events-none,
 * and clipped by an overflow-hidden parent so it can never cause
 * horizontal scroll on small screens.
 */
export default function Aurora({ className = '', variant = 'default' }) {
  const blobs =
    variant === 'subtle'
      ? [
          { c: 'bg-brand-200/40', s: 'h-[26rem] w-[26rem]', p: '-top-32 -left-24' },
          { c: 'bg-sky-200/35', s: 'h-[22rem] w-[22rem]', p: 'top-1/3 -right-24' },
        ]
      : [
          { c: 'bg-brand-200/50', s: 'h-[30rem] w-[30rem]', p: '-top-40 left-[8%]' },
          { c: 'bg-sky-200/40', s: 'h-[28rem] w-[28rem]', p: 'top-10 right-[4%]' },
          { c: 'bg-indigo-200/35', s: 'h-[24rem] w-[24rem]', p: 'bottom-0 left-1/3' },
        ]

  return (
    <div
      className={`pointer-events-none absolute inset-0 overflow-hidden ${className}`}
      aria-hidden="true"
    >
      {blobs.map((b, i) => (
        <div
          key={i}
          className={`absolute rounded-full blur-[110px] animate-aurora ${b.c} ${b.s} ${b.p}`}
          style={{ animationDelay: `${i * -6}s` }}
        />
      ))}
    </div>
  )
}
