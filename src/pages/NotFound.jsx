import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import Aurora from '../components/ui/Aurora'

export default function NotFound() {
  return (
    <section className="relative isolate flex min-h-[70vh] items-center overflow-hidden py-24">
      <Aurora variant="subtle" />
      <div className="mx-auto max-w-2xl px-5 text-center sm:px-8">
        <p className="font-display text-7xl font-extrabold sm:text-8xl">
          <span className="gradient-text">404</span>
        </p>
        <h1 className="mt-6 text-2xl font-bold sm:text-3xl">This page doesn&apos;t exist</h1>
        <p className="mt-4 leading-relaxed text-muted">
          The link may be broken or the page may have moved. Everything worth seeing is
          back on the home page.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-[linear-gradient(100deg,#9333ea,#6366f1_55%,#3b82f6)] px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-brand-600/25 transition-transform duration-300 hover:-translate-y-0.5"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Back to home
        </Link>
      </div>
    </section>
  )
}
