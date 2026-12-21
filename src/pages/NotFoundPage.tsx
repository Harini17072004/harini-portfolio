import { Link } from 'react-router-dom'
import { Container } from '../components/layout/Container'

export function NotFoundPage() {
  return (
    <section className="py-24">
      <Container>
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-600">404</p>
        <h1 className="mt-3 text-4xl font-bold text-ink-900">Page not found</h1>
        <p className="mt-4 text-ink-700">The page you’re looking for doesn’t exist.</p>
        <Link to="/" className="mt-8 inline-flex rounded-xl bg-brand-600 px-5 py-3 text-sm font-semibold text-white hover:bg-brand-700">
          Go home
        </Link>
      </Container>
    </section>
  )
}
