import { useRef, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { CheckCircle2, Mail, MapPin, Phone, Send } from 'lucide-react'
import { FaGithub, FaLinkedinIn, FaWhatsapp } from 'react-icons/fa6'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { budgetOptions, serviceOptions } from '../data/formOptions'
import { site, whatsappLink } from '../data/site'

const EMPTY = {
  name: '', email: '', phone: '', company: '', service: '', budget: '', message: '',
}

/** Pure validation so it is trivial to unit-test or extend. */
function validate(values) {
  const errors = {}

  if (!values.name.trim()) errors.name = 'Please enter your name.'
  else if (values.name.trim().length < 2) errors.name = 'That name looks too short.'

  if (!values.email.trim()) errors.email = 'Please enter your email address.'
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(values.email.trim()))
    errors.email = 'Please enter a valid email address.'

  // Phone is optional, but validate the shape when it is filled in.
  if (values.phone.trim() && !/^[+\d][\d\s()-]{6,17}$/.test(values.phone.trim()))
    errors.phone = 'Please enter a valid phone number.'

  if (!values.service) errors.service = 'Please choose a service.'
  if (!values.budget) errors.budget = 'Please choose a budget range.'

  if (!values.message.trim()) errors.message = 'Please tell me about your project.'
  else if (values.message.trim().length < 15)
    errors.message = 'A little more detail helps me give you a useful answer.'

  return errors
}

const FIELD_CLASS =
  'w-full rounded-xl border bg-white px-4 py-3 text-sm text-ink placeholder:text-muted transition duration-200 focus:outline-none focus:ring-4 focus:ring-brand-100'

function Field({ id, label, error, required, children, className = '' }) {
  return (
    <div className={className}>
      <label htmlFor={id} className="mb-1.5 block text-xs font-semibold text-body">
        {label}
        {required && <span className="ml-0.5 text-brand-600" aria-hidden="true">*</span>}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} role="alert" className="mt-1.5 text-xs text-rose-600">
          {error}
        </p>
      )}
    </div>
  )
}

export default function Contact() {
  const [values, setValues] = useState(EMPTY)
  const [errors, setErrors] = useState({})
  const [sent, setSent] = useState(false)
  const formRef = useRef(null)
  const reduce = useReducedMotion()

  const update = (e) => {
    const { name, value } = e.target
    setValues((v) => ({ ...v, [name]: value }))
    // Clear an error as soon as the user starts fixing it.
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }))
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const found = validate(values)
    setErrors(found)

    if (Object.keys(found).length) {
      // Move focus to the first problem so keyboard users aren't stranded.
      const firstKey = Object.keys(found)[0]
      formRef.current?.elements[firstKey]?.focus()
      return
    }

    /* ──────────────────────────────────────────────────────────────────
       TODO: wire this up to your real backend or form service, e.g.
         await fetch('https://formspree.io/f/xxxxxxx', {
           method: 'POST',
           headers: { 'Content-Type': 'application/json' },
           body: JSON.stringify(values),
         })
       Until then the enquiry is handed to the visitor's email client, so
       the form genuinely works with no server behind it.
       ────────────────────────────────────────────────────────────────── */
    const body = [
      `Name: ${values.name}`,
      `Email: ${values.email}`,
      values.phone && `Phone: ${values.phone}`,
      values.company && `Company: ${values.company}`,
      `Service: ${values.service}`,
      `Budget: ${values.budget}`,
      '',
      values.message,
    ]
      .filter(Boolean)
      .join('\n')

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(
      `Project enquiry — ${values.service}`
    )}&body=${encodeURIComponent(body)}`

    setSent(true)
    setValues(EMPTY)
  }

  const fieldBorder = (name) =>
    errors[name] ? 'border-rose-400 bg-rose-50/50' : 'border-line-strong focus:border-brand-500'

  const describedBy = (name) => (errors[name] ? `${name}-error` : undefined)

  const details = [
    { icon: Mail, label: 'Email', value: site.email, href: `mailto:${site.email}` },
    { icon: Phone, label: 'Phone', value: site.phone, href: `tel:${site.phone.replace(/\s/g, '')}` },
    { icon: FaWhatsapp, label: 'WhatsApp', value: 'Message me directly', href: whatsappLink() },
    { icon: MapPin, label: 'Location', value: site.location },
  ]

  return (
    <section id="contact" className="relative py-24 sm:py-28 lg:py-32">
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(55%_45%_at_50%_0%,rgba(139,92,246,0.1),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build"
          titleAccent="Something Great"
          description="Tell me what you need and I'll come back with an honest opinion, a timeline and a fixed quote — usually within 24 hours."
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-10">
          {/* ── Details ── */}
          <Reveal>
            <div className="card h-full rounded-3xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-ink">Get in touch</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">
                Prefer to skip the form? Reach out on whichever channel suits you.
              </p>

              <ul className="mt-8 space-y-5">
                {details.map(({ icon: Icon, label, value, href }) => (
                  <li key={label} className="flex items-start gap-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-line bg-[linear-gradient(140deg,#f3e8ff,#e0edff)]">
                      <Icon className="h-4.5 w-4.5 text-brand-600" aria-hidden="true" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-[0.68rem] font-semibold uppercase tracking-wider text-muted">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          {...(href.startsWith('http')
                            ? { target: '_blank', rel: 'noopener noreferrer' }
                            : {})}
                          className="break-words text-sm font-medium text-body transition-colors hover:text-brand-600"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-sm font-medium text-body">{value}</p>
                      )}
                    </div>
                  </li>
                ))}
              </ul>

              <div className="mt-8 flex items-center gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3">
                <span className="relative flex h-2 w-2 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-70" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                <p className="text-xs font-medium text-emerald-800">{site.availability}</p>
              </div>

              <div className="mt-6 flex gap-2.5">
                <a
                  href={whatsappLink()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-1 items-center justify-center gap-2 rounded-xl bg-[#1f7a45] px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-[#259553]"
                >
                  <FaWhatsapp className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
                {[
                  { href: site.socials.linkedin, Icon: FaLinkedinIn, label: 'LinkedIn' },
                  { href: site.socials.github, Icon: FaGithub, label: 'GitHub' },
                ].map(({ href, Icon, label }) => (
                  <a
                    key={label}
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={label}
                    className="flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-card text-body transition-colors hover:border-brand-400/40 hover:text-ink"
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          {/* ── Form ── */}
          <Reveal delay={0.1}>
            <div className="card relative rounded-3xl p-6 sm:p-8">
              <AnimatePresence>
                {sent && (
                  <motion.div
                    initial={{ opacity: 0, y: -8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: reduce ? 0 : 0.3 }}
                    role="status"
                    className="mb-6 flex items-start gap-2.5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3.5"
                  >
                    <CheckCircle2 className="mt-0.5 h-4.5 w-4.5 shrink-0 text-emerald-600" aria-hidden="true" />
                    <p className="text-sm leading-relaxed text-emerald-900">
                      Your email app should have opened with the enquiry ready to send.
                      If it didn&apos;t, email me directly at{' '}
                      <a href={`mailto:${site.email}`} className="font-semibold underline underline-offset-2">
                        {site.email}
                      </a>
                      .
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              <form ref={formRef} onSubmit={handleSubmit} noValidate>
                <div className="grid gap-5 sm:grid-cols-2">
                  <Field id="name" label="Name" required error={errors.name}>
                    <input
                      id="name" name="name" type="text" autoComplete="name"
                      value={values.name} onChange={update}
                      aria-invalid={!!errors.name} aria-describedby={describedBy('name')}
                      placeholder="Your full name"
                      className={`${FIELD_CLASS} ${fieldBorder('name')}`}
                    />
                  </Field>

                  <Field id="email" label="Email" required error={errors.email}>
                    <input
                      id="email" name="email" type="email" autoComplete="email"
                      value={values.email} onChange={update}
                      aria-invalid={!!errors.email} aria-describedby={describedBy('email')}
                      placeholder="you@company.com"
                      className={`${FIELD_CLASS} ${fieldBorder('email')}`}
                    />
                  </Field>

                  <Field id="phone" label="Phone" error={errors.phone}>
                    <input
                      id="phone" name="phone" type="tel" autoComplete="tel"
                      value={values.phone} onChange={update}
                      aria-invalid={!!errors.phone} aria-describedby={describedBy('phone')}
                      placeholder="+91 90000 00000"
                      className={`${FIELD_CLASS} ${fieldBorder('phone')}`}
                    />
                  </Field>

                  <Field id="company" label="Company">
                    <input
                      id="company" name="company" type="text" autoComplete="organization"
                      value={values.company} onChange={update}
                      placeholder="Company or brand name"
                      className={`${FIELD_CLASS} ${fieldBorder('company')}`}
                    />
                  </Field>

                  <Field id="service" label="Service required" required error={errors.service}>
                    <select
                      id="service" name="service"
                      value={values.service} onChange={update}
                      aria-invalid={!!errors.service} aria-describedby={describedBy('service')}
                      className={`${FIELD_CLASS} ${fieldBorder('service')} ${
                        values.service ? '' : 'text-muted'
                      }`}
                    >
                      <option value="">Select a service</option>
                      {serviceOptions.map((option) => (
                        <option key={option} value={option} className="bg-white text-ink">
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field id="budget" label="Project budget" required error={errors.budget}>
                    <select
                      id="budget" name="budget"
                      value={values.budget} onChange={update}
                      aria-invalid={!!errors.budget} aria-describedby={describedBy('budget')}
                      className={`${FIELD_CLASS} ${fieldBorder('budget')} ${
                        values.budget ? '' : 'text-muted'
                      }`}
                    >
                      <option value="">Select a range</option>
                      {budgetOptions.map((option) => (
                        <option key={option} value={option} className="bg-white text-ink">
                          {option}
                        </option>
                      ))}
                    </select>
                  </Field>

                  <Field
                    id="message" label="Project details" required
                    error={errors.message} className="sm:col-span-2"
                  >
                    <textarea
                      id="message" name="message" rows={5}
                      value={values.message} onChange={update}
                      aria-invalid={!!errors.message} aria-describedby={describedBy('message')}
                      placeholder="What are you building, who is it for, and when do you need it live?"
                      className={`${FIELD_CLASS} ${fieldBorder('message')} resize-y`}
                    />
                  </Field>
                </div>

                <button
                  type="submit"
                  className="group mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[linear-gradient(100deg,#9333ea,#6366f1_55%,#3b82f6)] bg-[length:200%_100%] bg-left px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-all duration-300 hover:-translate-y-0.5 hover:bg-right hover:shadow-brand-500/40 sm:text-base"
                >
                  Send Project Request
                  <Send className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" aria-hidden="true" />
                </button>

                <p className="mt-4 text-center text-xs text-muted">
                  Your details are only used to reply to this enquiry.
                </p>
              </form>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
