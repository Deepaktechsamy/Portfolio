import { useMemo, useState } from 'react'
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { FaGithub } from 'react-icons/fa6'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { projectCategories, projects } from '../data/projects'

function ProjectCard({ project }) {
  return (
    <article className="group card gradient-ring flex h-full flex-col overflow-hidden rounded-2xl transition-all duration-300 hover:-translate-y-2 hover:shadow-2xl hover:shadow-slate-900/10">
      {/* Media — fixed aspect ratio so the grid never shifts while loading */}
      <div className="relative aspect-[3/2] overflow-hidden bg-card">
        <img
          src={project.image}
          alt={`${project.title} — ${project.label} interface mockup`}
          width={project.width}
          height={project.height}
          loading="lazy"
          decoding="async"
          className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.06]"
        />

        {/* gradient scrim + hover actions */}
        <div
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-white/70 via-transparent to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 rounded-full border border-line bg-white/90 px-3 py-1 text-[0.68rem] font-semibold uppercase tracking-wider text-brand-700 shadow-sm backdrop-blur">
          {project.category}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-medium uppercase tracking-wider text-muted">
          {project.label}
        </p>
        <h3 className="mt-2 text-lg font-bold text-ink sm:text-xl">{project.title}</h3>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {project.description}
        </p>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-brand-100 bg-brand-50 px-2 py-1 text-[0.68rem] font-medium text-brand-700"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-6 flex items-center gap-3 border-t border-line pt-5">
          <a
            href={project.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg bg-soft px-3.5 py-2 text-xs font-semibold text-body transition-colors hover:bg-line hover:text-ink"
          >
            <FaGithub className="h-3.5 w-3.5" aria-hidden="true" />
            View Code
            <span className="sr-only"> for {project.title} on GitHub</span>
          </a>

          {/* Only rendered when a deployment actually exists. */}
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-brand-600 transition-colors hover:text-brand-700"
            >
              Live Demo
              <ArrowUpRight
                className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
              <span className="sr-only"> of {project.title}</span>
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export default function Projects() {
  const [filter, setFilter] = useState('All')
  const reduce = useReducedMotion()

  const visible = useMemo(
    () => (filter === 'All' ? projects : projects.filter((p) => p.category === filter)),
    [filter]
  )

  return (
    <section id="projects" className="relative py-24 sm:py-28 lg:py-32">
      {/* section tint */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,rgba(99,102,241,0.07),transparent_70%)]"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Portfolio"
          title="Selected"
          titleAccent="Work"
          description="Full-stack applications and front-end builds. Every project links straight to its source on GitHub."
        />

        {/* Filters */}
        <Reveal delay={0.1}>
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="mt-12 flex flex-wrap justify-center gap-2"
          >
            {projectCategories.map((category) => {
              const isActive = filter === category
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setFilter(category)}
                  className={`relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-200 sm:px-5 ${
                    isActive ? 'text-brand-700' : 'text-muted hover:text-ink'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="project-filter-pill"
                      className="absolute inset-0 -z-10 rounded-full border border-brand-200 bg-brand-50"
                      transition={reduce ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }}
                    />
                  )}
                  {!isActive && (
                    <span className="absolute inset-0 -z-10 rounded-full border border-line bg-card" />
                  )}
                  {category}
                </button>
              )
            })}
          </div>
        </Reveal>

        {/* Grid */}
        <motion.ul layout className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {visible.map((project) => (
              <motion.li
                key={project.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={reduce ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.32, ease: [0.21, 0.47, 0.32, 0.98] }}
              >
                <ProjectCard project={project} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>

        <p aria-live="polite" className="sr-only">
          Showing {visible.length} {filter === 'All' ? '' : `${filter} `}
          project{visible.length === 1 ? '' : 's'}.
        </p>

        <Reveal delay={0.1}>
          <p className="mt-12 text-center text-sm text-muted">
            Looking for something similar?{' '}
            <a href="#contact" className="font-semibold text-brand-600 underline-offset-4 hover:underline">
              Tell me about your project
            </a>
            .
          </p>
        </Reveal>
      </div>
    </section>
  )
}
