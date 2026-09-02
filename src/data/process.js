/** "How I work" timeline. */
export const processSteps = [
  {
    number: '01',
    icon: 'MessageSquare',
    title: 'Discovery',
    subtitle: 'Discuss',
    description:
      'Tell me about your business, your audience and what success looks like. I ask the questions that shape everything downstream.',
  },
  {
    number: '02',
    icon: 'ClipboardList',
    title: 'Planning',
    subtitle: 'Plan',
    description:
      'I define the features, site structure, technology and timeline — so you know exactly what you are getting and when.',
  },
  {
    number: '03',
    icon: 'PenTool',
    title: 'UI/UX Design',
    subtitle: 'Design',
    description:
      'A clean, intuitive, conversion-focused interface designed around how your customers actually behave.',
  },
  {
    number: '04',
    icon: 'Code2',
    title: 'Development',
    subtitle: 'Build',
    description:
      'I build the website or application with modern technologies, writing code that stays readable and easy to extend.',
  },
  {
    number: '05',
    icon: 'ShieldCheck',
    title: 'Testing',
    subtitle: 'Test',
    description:
      'Responsiveness, performance, functionality and cross-browser behaviour are all verified before anything goes live.',
  },
  {
    number: '06',
    icon: 'Rocket',
    title: 'Launch & Support',
    subtitle: 'Grow',
    description:
      'I deploy, configure production infrastructure, then stay on for maintenance, improvements and new features.',
  },
]

/**
 * Featured case study shown as a single large timeline block.
 *
 * TODO: `metrics` below are illustrative placeholders, not measurements from
 * your work. They will appear on your live site as claims about your results —
 * replace them with numbers you can actually stand behind, or delete them.
 */
export const caseStudy = {
  eyebrow: 'Featured Case Study',
  title: 'From Idea to Production',
  description:
    'Every project follows the same disciplined path — from a first conversation about your business to a deployed, monitored, supported product. Here is what that looks like in practice.',
  metrics: [
    { value: '98', suffix: '/100', label: 'Lighthouse performance' },
    { value: '1.2', suffix: 's', label: 'Largest Contentful Paint' },
    { value: '3', suffix: ' weeks', label: 'Typical build time' },
  ],
  steps: [
    { number: '01', title: 'Discovery', description: 'Understand the business, audience, goals and requirements.' },
    { number: '02', title: 'UI/UX Design', description: 'Create a clean and conversion-focused user experience.' },
    { number: '03', title: 'Development', description: 'Build the website or application using modern technologies.' },
    { number: '04', title: 'Testing', description: 'Test responsiveness, performance, functionality and browser compatibility.' },
    { number: '05', title: 'Deployment', description: 'Deploy the application and configure production infrastructure.' },
    { number: '06', title: 'Support', description: 'Provide maintenance, improvements and future feature development.' },
  ],
}
