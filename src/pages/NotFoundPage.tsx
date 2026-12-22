import { Link } from 'react-router-dom'
import { ArrowLeft } from 'lucide-react'
import { Container } from '../components/layout/Container'

export function NotFoundPage() {
  return (
    <section className="py-24 bg-surface">
      <Container>
        <div className="text-center max-w-md mx-auto">
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">404</p>
          <h1 className="mt-3 text-4xl font-bold text-ink-900">Page not found</h1>
          <p className="mt-4 text-ink-700">The page you&rsquo;re looking for doesn&rsquo;t exist.</p>
          <Link to="/" className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700 hover:shadow-lg transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2">
            <ArrowLeft size={16} aria-hidden="true" /> Go home
          </Link>
        </div>
      </Container>
    </section>
  )
}