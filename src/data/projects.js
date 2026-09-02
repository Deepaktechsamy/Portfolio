/**
 * Projects — every entry here is a real repository on your GitHub account.
 * Add, remove or reorder freely; the grid and the category filter both derive
 * from this array.
 *
 * `repoUrl` is the source (always shown). `liveUrl` renders a "Live Demo"
 * button only when it is set — right now none are, because the Vercel
 * deployments for eDrive, ecom and portfo all return 404. Redeploy them and
 * paste the URLs back in; the buttons appear automatically.
 *
 * `image` points at an ILLUSTRATIVE mockup in /public/projects, not a
 * screenshot of the project. Replace each one with a real screenshot once the
 * sites are live again — keep `width`/`height` matching the real pixel size so
 * the grid never shifts while images load.
 *
 * Two repositories are deliberately excluded because they are empty:
 * `client-demo` and `clothing_web` (0 KB, no files). Push code to them and they
 * are worth adding.
 */
export const projectCategories = ['All', 'E-commerce', 'Full Stack', 'Frontend']

export const projects = [
  {
    slug: 'ecom',
    title: 'E-commerce Platform',
    category: 'E-commerce',
    label: 'Full-stack store',
    description:
      'Online storefront with a separate admin panel for products and orders. JWT authentication, Cloudinary image uploads, and checkout wired to both Stripe and Razorpay.',
    tech: ['React', 'Node.js', 'Express', 'MongoDB', 'Stripe'],
    image: '/projects/ecommerce.svg',
    width: 1200,
    height: 800,
    repoUrl: 'https://github.com/Deepaktechsamy/ecom',
    liveUrl: null, // TODO: redeploy, then paste the URL here
  },
  {
    slug: 'edrive',
    title: 'eDrive — Document Workspace',
    category: 'Full Stack',
    label: 'Full-stack app',
    description:
      'File workspace where users upload documents, read them in an in-browser PDF viewer, and ask questions about their contents through the Gemini API. Token-based auth over a MongoDB backend.',
    tech: ['React', 'Node.js', 'MongoDB', 'Gemini API'],
    image: '/projects/dashboard.svg',
    width: 1200,
    height: 800,
    repoUrl: 'https://github.com/Deepaktechsamy/eDrive',
    liveUrl: null, // TODO: redeploy, then paste the URL here
  },
  {
    slug: 'portfo',
    title: 'Portfolio Web App',
    category: 'Frontend',
    label: 'React + TypeScript',
    description:
      'Single-page portfolio built with React and TypeScript on Vite, using shadcn/ui components, Tailwind CSS and validated forms via React Hook Form, with Vitest covering the form logic.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Vitest'],
    image: '/projects/saas-landing.svg',
    width: 1200,
    height: 800,
    repoUrl: 'https://github.com/Deepaktechsamy/portfo',
    liveUrl: null, // TODO: redeploy, then paste the URL here
  },
  {
    slug: 'html-portfolio',
    title: 'First Portfolio Site',
    category: 'Frontend',
    label: 'Hand-coded HTML/CSS',
    description:
      'My first portfolio, written by hand in HTML and CSS with no framework — the groundwork for everything above. Kept here because the fundamentals still matter.',
    tech: ['HTML', 'CSS'],
    image: '/projects/wordpress-corporate.svg',
    width: 1200,
    height: 800,
    repoUrl: 'https://github.com/Deepaktechsamy/html-portfolio',
    liveUrl: null,
  },
]
