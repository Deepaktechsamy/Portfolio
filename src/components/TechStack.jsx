import { Cloud, Share2 } from 'lucide-react'
import {
  SiCss, SiElementor, SiExpress, SiFigma, SiFramer, SiGit, SiGithub, SiHtml5,
  SiJavascript, SiMongodb, SiMysql, SiNextdotjs, SiNodedotjs, SiPhp, SiReact,
  SiTailwindcss, SiTypescript, SiVercel, SiVite, SiWoocommerce, SiWordpress,
} from 'react-icons/si'
import Reveal from './ui/Reveal'
import SectionHeading from './ui/SectionHeading'
import { techGroups } from '../data/techStack'

/* Icons are imported by name (not `import *`) so the bundler can drop the
   thousands of icons this site does not use. */
const ICONS = {
  SiHtml5, SiCss, SiJavascript, SiTypescript, SiReact, SiNextdotjs, SiTailwindcss,
  SiFramer, SiNodedotjs, SiExpress, SiPhp, SiMongodb, SiMysql, SiWordpress,
  SiWoocommerce, SiElementor, SiGit, SiGithub, SiFigma, SiVite, SiVercel,
  Share2, Cloud,
}

function TechCard({ item, delay }) {
  const Icon = ICONS[item.icon] ?? Cloud
  return (
    <Reveal as="li" delay={delay}>
      <div
        className="group card flex h-full flex-col items-center justify-center gap-2.5 rounded-xl px-3 py-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-line-strong hover:bg-soft"
        style={{ '--tech': item.color }}
      >
        <Icon
          className="h-7 w-7 text-muted transition-colors duration-300 group-hover:text-[var(--tech)]"
          aria-hidden="true"
        />
        <span className="text-xs font-medium text-muted transition-colors duration-300 group-hover:text-ink">
          {item.name}
        </span>
      </div>
    </Reveal>
  )
}

export default function TechStack() {
  return (
    <section id="tech" className="relative py-24 sm:py-28 lg:py-32">
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Tech Stack"
          title="Technologies I"
          titleAccent="Work With"
          description="A focused, modern toolkit — chosen because it ships fast, scales cleanly and stays maintainable long after launch."
        />

        <div className="mt-16 space-y-10">
          {techGroups.map((group, gi) => (
            <div
              key={group.group}
              className="grid gap-6 border-t border-line pt-8 lg:grid-cols-[16rem_1fr] lg:gap-10"
            >
              <Reveal delay={0.04}>
                <h3 className="text-lg font-bold text-ink">{group.group}</h3>
                <p className="mt-1.5 text-sm text-muted">{group.blurb}</p>
              </Reveal>

              <ul className="grid grid-cols-3 gap-3 sm:grid-cols-4 lg:grid-cols-6 xl:grid-cols-8">
                {group.items.map((item, i) => (
                  <TechCard key={item.name} item={item} delay={0.03 * i + gi * 0.02} />
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
