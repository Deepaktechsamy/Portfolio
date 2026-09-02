import { ArrowUp, Mail } from 'lucide-react'
import { FaGithub, FaInstagram, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import { navLinks, site, whatsappLink } from '../data/site'
import { services } from '../data/services'

const SOCIALS = [
  { href: site.socials.linkedin, Icon: FaLinkedinIn, label: 'LinkedIn' },
  { href: site.socials.github, Icon: FaGithub, label: 'GitHub' },
  { href: site.socials.instagram, Icon: FaInstagram, label: 'Instagram' },
  { href: whatsappLink(), Icon: FaWhatsapp, label: 'WhatsApp' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="relative border-t border-white/[0.07] bg-navy-950">
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-[linear-gradient(90deg,transparent,rgba(139,92,246,0.5),transparent)]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-8 sm:py-20">
        <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          {/* Brand */}
          <div className="max-w-sm">
            <a href="#home" className="font-display text-2xl font-extrabold tracking-tight text-white">
              {site.logo.replace(/\.$/, '')}
              <span className="gradient-text-on-dark">.</span>
            </a>
            <p className="mt-4 text-sm leading-relaxed text-slate-400">{site.tagline}</p>

            <a
              href={`mailto:${site.email}`}
              className="mt-5 inline-flex items-center gap-2 text-sm font-medium text-slate-300 transition-colors hover:text-brand-300"
            >
              <Mail className="h-4 w-4" aria-hidden="true" />
              {site.email}
            </a>

            <ul className="mt-6 flex gap-2.5">
              {SOCIALS.map(({ href, Icon, label }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:border-brand-400/40 hover:text-white"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Quick links */}
          <nav aria-labelledby="footer-nav-heading">
            <h2 id="footer-nav-heading" className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Quick Links
            </h2>
            <ul className="mt-5 space-y-3">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-slate-400 transition-colors hover:text-brand-300"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Services */}
          <nav aria-labelledby="footer-services-heading">
            <h2 id="footer-services-heading" className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Services
            </h2>
            <ul className="mt-5 space-y-3">
              {services.slice(0, 6).map((service) => (
                <li key={service.number}>
                  <a
                    href="#services"
                    className="text-sm text-slate-400 transition-colors hover:text-brand-300"
                  >
                    {service.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Availability */}
          <div>
            <h2 className="font-sans text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">
              Availability
            </h2>
            <p className="mt-5 flex items-center gap-2 text-sm text-slate-300">
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
              </span>
              {site.availability}
            </p>
            <p className="mt-3 text-sm text-slate-500">{site.location}</p>
            <a
              href="#contact"
              className="mt-6 inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:border-brand-400/40"
            >
              Start a Project
            </a>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-5 border-t border-white/[0.07] pt-8 sm:flex-row">
          <p className="text-center text-xs text-slate-500 sm:text-left">
            © {year} {site.name}. All rights reserved.
          </p>

          <div className="flex items-center gap-5">
            <p className="text-xs text-slate-600">Built with React, Vite &amp; Tailwind CSS</p>
            <a
              href="#home"
              aria-label="Back to top"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/[0.08] bg-white/[0.03] text-slate-400 transition-all duration-200 hover:-translate-y-0.5 hover:text-white"
            >
              <ArrowUp className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
