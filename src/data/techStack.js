/**
 * Technology wall. `icon` is a react-icons/si export name unless `pack`
 * says otherwise, in which case it is a lucide-react name.
 * `color` is the brand colour used for the icon on hover.
 */
export const techGroups = [
  {
    group: 'Frontend',
    blurb: 'Interfaces people actually enjoy using.',
    items: [
      { name: 'HTML5', icon: 'SiHtml5', color: '#E34F26' },
      { name: 'CSS3', icon: 'SiCss', color: '#1572B6' },
      { name: 'JavaScript', icon: 'SiJavascript', color: '#F7DF1E' },
      { name: 'TypeScript', icon: 'SiTypescript', color: '#3178C6' },
      { name: 'React', icon: 'SiReact', color: '#61DAFB' },
      { name: 'Next.js', icon: 'SiNextdotjs', color: '#FFFFFF' },
      { name: 'Tailwind CSS', icon: 'SiTailwindcss', color: '#38BDF8' },
      { name: 'Framer Motion', icon: 'SiFramer', color: '#E879F9' },
    ],
  },
  {
    group: 'Backend',
    blurb: 'APIs and services that stay up.',
    items: [
      { name: 'Node.js', icon: 'SiNodedotjs', color: '#5FA04E' },
      { name: 'Express', icon: 'SiExpress', color: '#FFFFFF' },
      { name: 'REST APIs', icon: 'Share2', pack: 'lucide', color: '#A78BFA' },
      { name: 'PHP', icon: 'SiPhp', color: '#777BB4' },
    ],
  },
  {
    group: 'Database',
    blurb: 'Structured, queryable, backed up.',
    items: [
      { name: 'MongoDB', icon: 'SiMongodb', color: '#47A248' },
      { name: 'MySQL', icon: 'SiMysql', color: '#4479A1' },
    ],
  },
  {
    group: 'CMS & Commerce',
    blurb: 'Content your team can own.',
    items: [
      { name: 'WordPress', icon: 'SiWordpress', color: '#21759B' },
      { name: 'WooCommerce', icon: 'SiWoocommerce', color: '#96588A' },
      { name: 'Elementor', icon: 'SiElementor', color: '#E4405F' },
    ],
  },
  {
    group: 'Tools & Cloud',
    blurb: 'How the work gets shipped.',
    items: [
      { name: 'Git', icon: 'SiGit', color: '#F05032' },
      { name: 'GitHub', icon: 'SiGithub', color: '#FFFFFF' },
      { name: 'Figma', icon: 'SiFigma', color: '#F24E1E' },
      { name: 'Vite', icon: 'SiVite', color: '#A855F7' },
      { name: 'Vercel', icon: 'SiVercel', color: '#FFFFFF' },
      { name: 'AWS', icon: 'Cloud', pack: 'lucide', color: '#FF9900' },
    ],
  },
]

/** Flat list used for the About section's badge cloud. */
export const aboutBadges = [
  'React', 'Next.js', 'JavaScript', 'TypeScript', 'Node.js', 'Express',
  'MongoDB', 'MySQL', 'WordPress', 'Tailwind CSS', 'REST APIs', 'Git', 'AWS',
]
