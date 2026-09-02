/**
 * ─────────────────────────────────────────────────────────────────────────
 *  SITE CONFIG — the one file to edit when you make this site yours.
 *  Every value marked TODO is a clearly-fake placeholder. Nothing here
 *  should reach production unchanged.
 * ─────────────────────────────────────────────────────────────────────────
 */
export const site = {
  logo: 'DV.',
  name: 'Deepak Vellaichamy',       // TODO: confirm spelling — inferred from your git config
  role: 'Freelance Web & Software Developer',
  tagline: 'Building modern digital experiences for ambitious businesses.',

  email: 'deepaktechsol@gmail.com',
  // TODO: replace these two with your real number before sharing the site.
  phone: '+91 90000 00000',
  whatsapp: '919000000000',         // digits only, with country code
  location: 'India · Working with clients worldwide',
  availability: 'Available for freelance projects',

  socials: {
    github: 'https://github.com/Deepaktechsamy',
    linkedin: 'https://linkedin.com/in/your-username',   // TODO
    instagram: 'https://instagram.com/your-username',    // TODO
  },
}

/** Pre-filled WhatsApp deep link used by every "WhatsApp Me" button. */
export const whatsappLink = (
  message = "Hi! I'd like to discuss a project with you."
) => `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}`

/** Navigation — drives the navbar, the mobile menu and the scroll-spy. */
export const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Projects', href: '#projects' },
  { label: 'Process', href: '#process' },
  { label: 'Tech Stack', href: '#tech' },
  { label: 'Contact', href: '#contact' },
]
