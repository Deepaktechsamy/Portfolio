/**
 * Projects. Add, remove or reorder freely — the grid and the category
 * filter both derive from this array.
 *
 * `image` points at /public/projects/*.svg. Those are placeholder mockups:
 * drop a real screenshot at the same path (or change the path) and the card
 * updates with no code changes. Keep `width`/`height` matching the real
 * aspect ratio so the grid never shifts while images load.
 */
export const projectCategories = [
  'All',
  'React',
  'WordPress',
  'Custom Website',
  'E-commerce',
  'Software',
]

export const projects = [
  {
    slug: 'legal-services-platform',
    title: 'Legal Services Platform',
    category: 'React',
    label: 'Web Platform',
    description:
      'Service discovery and enquiry platform with structured service pages, document checklists and a multi-step lead capture flow.',
    tech: ['React', 'Next.js', 'Tailwind CSS'],
    image: '/projects/legal-platform.svg',
    width: 1200,
    height: 800,
    liveUrl: '#',
    caseStudyUrl: '#',
    featured: true,
  },
  {
    slug: 'ecommerce-platform',
    title: 'Modern E-commerce Platform',
    category: 'E-commerce',
    label: 'Online Store',
    description:
      'Responsive storefront with product management, cart, checkout and payment integration, plus an order dashboard for the owner.',
    tech: ['React', 'Node.js', 'Payments'],
    image: '/projects/ecommerce.svg',
    width: 1200,
    height: 800,
    liveUrl: '#',
    caseStudyUrl: '#',
    featured: true,
  },
  {
    slug: 'corporate-wordpress',
    title: 'Corporate WordPress Website',
    category: 'WordPress',
    label: 'Business Website',
    description:
      'SEO-friendly WordPress build on a custom theme, with a simple editing experience so the team can update content themselves.',
    tech: ['WordPress', 'PHP', 'Custom Theme'],
    image: '/projects/wordpress-corporate.svg',
    width: 1200,
    height: 800,
    liveUrl: '#',
    caseStudyUrl: '#',
  },
  {
    slug: 'business-dashboard',
    title: 'Business Management Dashboard',
    category: 'Software',
    label: 'Custom Software',
    description:
      'Admin dashboard for managing customers, analytics and daily operations, with role-based access and exportable reports.',
    tech: ['React', 'REST API', 'MongoDB'],
    image: '/projects/dashboard.svg',
    width: 1200,
    height: 800,
    liveUrl: '#',
    caseStudyUrl: '#',
    featured: true,
  },
  {
    slug: 'healthcare-website',
    title: 'Healthcare & Clinic Website',
    category: 'Custom Website',
    label: 'Business Website',
    description:
      'Clinic website with service pages, doctor profiles, an appointment enquiry form and one-tap WhatsApp booking.',
    tech: ['React', 'Next.js', 'WhatsApp API'],
    image: '/projects/healthcare.svg',
    width: 1200,
    height: 800,
    liveUrl: '#',
    caseStudyUrl: '#',
  },
  {
    slug: 'lead-management-system',
    title: 'Lead Management System',
    category: 'Software',
    label: 'Custom CRM',
    description:
      'CRM-style application for tracking leads, follow-ups and sales activity, with pipeline stages and team assignment.',
    tech: ['React', 'Node.js', 'MongoDB'],
    image: '/projects/crm.svg',
    width: 1200,
    height: 800,
    liveUrl: '#',
    caseStudyUrl: '#',
  },
  {
    slug: 'saas-landing-platform',
    title: 'SaaS Landing Platform',
    category: 'Custom Website',
    label: 'Landing Page',
    description:
      'High-converting marketing site with pricing tiers, feature storytelling and a signup flow tuned for paid-traffic campaigns.',
    tech: ['React', 'Tailwind CSS', 'Framer Motion'],
    image: '/projects/saas-landing.svg',
    width: 1200,
    height: 800,
    liveUrl: '#',
    caseStudyUrl: '#',
  },
  {
    slug: 'restaurant-website',
    title: 'Restaurant & Local Business Site',
    category: 'WordPress',
    label: 'Local Business',
    description:
      'Menu-driven website with gallery, table enquiry form, Google Maps and local SEO built in for nearby search visibility.',
    tech: ['WordPress', 'Elementor', 'Local SEO'],
    image: '/projects/restaurant.svg',
    width: 1200,
    height: 800,
    liveUrl: '#',
    caseStudyUrl: '#',
  },
]
