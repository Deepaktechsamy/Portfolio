import { motion, useReducedMotion } from 'framer-motion'

/**
 * Scroll-reveal wrapper. Animates once, respects prefers-reduced-motion,
 * and only ever touches transform/opacity so it never triggers layout.
 */
export default function Reveal({
  children,
  delay = 0,
  y = 24,
  as = 'div',
  className = '',
  ...rest
}) {
  const reduce = useReducedMotion()
  const MotionTag = motion[as] ?? motion.div

  if (reduce) {
    const Tag = as
    return <Tag className={className} {...rest}>{children}</Tag>
  }

  return (
    <MotionTag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '0px 0px -80px 0px' }}
      transition={{ duration: 0.55, delay, ease: [0.21, 0.47, 0.32, 0.98] }}
      {...rest}
    >
      {children}
    </MotionTag>
  )
}
