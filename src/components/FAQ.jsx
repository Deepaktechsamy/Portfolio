import { useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { faqs } from '../data/faqs'

export default function FAQ() {
  const [open, setOpen] = useState(0)
  const reduce = useReducedMotion()

  return (
    <section aria-labelledby="faq-heading" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Questions, Answered"
          description="The things clients usually ask before we start. If yours isn't here, just send it over."
        />

        <div className="mx-auto mt-14 max-w-3xl">
          <ul className="space-y-3">
            {faqs.map((faq, i) => {
              const isOpen = open === i
              const panelId = `faq-panel-${i}`
              const buttonId = `faq-button-${i}`

              return (
                <Reveal as="li" key={faq.question} delay={i * 0.04}>
                  <div
                    className={`card overflow-hidden rounded-2xl transition-colors duration-300 ${
                      isOpen ? 'border-brand-400/25 bg-soft' : ''
                    }`}
                  >
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => setOpen(isOpen ? -1 : i)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left sm:px-6"
                      >
                        <span
                          className={`text-[0.95rem] font-semibold transition-colors sm:text-base ${
                            isOpen ? 'text-ink' : 'text-body'
                          }`}
                        >
                          {faq.question}
                        </span>
                        <motion.span
                          animate={{ rotate: isOpen ? 45 : 0 }}
                          transition={{ duration: reduce ? 0 : 0.25 }}
                          className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-colors ${
                            isOpen
                              ? 'border-brand-400/40 bg-brand-500/15 text-brand-600'
                              : 'border-line bg-card text-muted'
                          }`}
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                        </motion.span>
                      </button>
                    </h3>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          role="region"
                          aria-labelledby={buttonId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: reduce ? 0 : 0.3, ease: [0.21, 0.47, 0.32, 0.98] }}
                          className="overflow-hidden"
                        >
                          <p className="px-5 pb-5 text-sm leading-relaxed text-muted sm:px-6 sm:pb-6">
                            {faq.answer}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </Reveal>
              )
            })}
          </ul>
        </div>
      </div>
    </section>
  )
}
