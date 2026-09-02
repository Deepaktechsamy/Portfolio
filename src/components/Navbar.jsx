import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { navLinks, site } from '../data/site'
import { useActiveSection } from '../hooks/useActiveSection'

const SECTION_IDS = navLinks.map((l) => l.href.replace('#', ''))

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const active = useActiveSection(SECTION_IDS)
  const reduce = useReducedMotion()

  // Condense the bar once the user leaves the hero.
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Lock body scroll and allow Escape while the mobile sheet is open.
  useEffect(() => {
    if (!open) return
    const { overflow } = document.body.style
    document.body.style.overflow = 'hidden'
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = overflow
      window.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open
          ? 'border-b border-line bg-page/85 shadow-sm shadow-slate-900/[0.04] backdrop-blur-xl'
          : 'border-b border-transparent bg-transparent'
      }`}
    >
      <nav
        aria-label="Primary"
        className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-5 sm:h-[4.5rem] sm:px-8"
      >
        {/* Logo */}
        <a
          href="#home"
          onClick={() => setOpen(false)}
          className="shrink-0 font-display text-xl font-extrabold tracking-tight text-ink sm:text-2xl"
        >
          {site.logo.replace(/\.$/, '')}
          <span className="gradient-text">.</span>
          <span className="sr-only"> — {site.name}, {site.role}. Back to top</span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden items-center gap-1 lg:flex">
          {navLinks.map((link) => {
            const id = link.href.replace('#', '')
            const isActive = active === id
            return (
              <li key={link.href}>
                <a
                  href={link.href}
                  aria-current={isActive ? 'true' : undefined}
                  className={`relative rounded-lg px-3.5 py-2 text-sm font-medium transition-colors duration-200 ${
                    isActive ? 'text-ink' : 'text-muted hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 -z-10 rounded-lg border border-line bg-card shadow-sm"
                      transition={
                        reduce
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 380, damping: 32 }
                      }
                    />
                  )}
                  {link.label}
                </a>
              </li>
            )
          })}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <a
            href="#contact"
            className="group hidden items-center gap-1.5 rounded-xl bg-[linear-gradient(100deg,#9333ea,#6366f1_55%,#3b82f6)] bg-[length:200%_100%] bg-left px-4 py-2.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-right hover:shadow-brand-500/40 sm:inline-flex"
          >
            Let&apos;s Talk
            <ArrowUpRight
              className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              aria-hidden="true"
            />
          </a>

          {/* Animated hamburger */}
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="flex h-10 w-10 items-center justify-center rounded-lg border border-line bg-card text-ink shadow-sm lg:hidden"
          >
            <span className="relative block h-4 w-5" aria-hidden="true">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="absolute left-0 block h-0.5 w-5 rounded-full bg-ink"
                  initial={false}
                  animate={
                    open
                      ? [
                          { top: 7, rotate: 45, opacity: 1 },
                          { top: 7, opacity: 0, scaleX: 0 },
                          { top: 7, rotate: -45, opacity: 1 },
                        ][i]
                      : [
                          { top: 0, rotate: 0, opacity: 1, scaleX: 1 },
                          { top: 7, rotate: 0, opacity: 1, scaleX: 1 },
                          { top: 14, rotate: 0, opacity: 1, scaleX: 1 },
                        ][i]
                  }
                  transition={{ duration: reduce ? 0 : 0.25, ease: 'easeOut' }}
                />
              ))}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile sheet */}
      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: reduce ? 0 : 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
            className="overflow-hidden border-t border-line bg-card/95 shadow-lg shadow-slate-900/5 backdrop-blur-xl lg:hidden"
          >
            <ul className="mx-auto max-w-7xl px-5 py-4 sm:px-8">
              {navLinks.map((link, i) => {
                const isActive = active === link.href.replace('#', '')
                return (
                  <motion.li
                    key={link.href}
                    initial={reduce ? false : { opacity: 0, x: -12 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: reduce ? 0 : 0.04 * i, duration: 0.25 }}
                  >
                    <a
                      href={link.href}
                      onClick={() => setOpen(false)}
                      aria-current={isActive ? 'true' : undefined}
                      className={`flex items-center justify-between border-b border-line py-3.5 text-base font-medium transition-colors ${
                        isActive ? 'text-brand-700' : 'text-body'
                      }`}
                    >
                      {link.label}
                      <span className="font-mono text-xs text-faint">
                        0{i + 1}
                      </span>
                    </a>
                  </motion.li>
                )
              })}
              <li className="pt-4">
                <a
                  href="#contact"
                  onClick={() => setOpen(false)}
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(100deg,#9333ea,#6366f1_55%,#3b82f6)] px-5 py-3.5 text-sm font-semibold text-white"
                >
                  Let&apos;s Talk
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
