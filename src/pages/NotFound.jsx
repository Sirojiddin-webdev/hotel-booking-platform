import { Link } from 'react-router-dom'

export default function NotFound() {
  return (
    <div className="container-page flex flex-col items-center gap-4 py-24 text-center">
      <p className="text-sm font-semibold uppercase tracking-widest text-terracotta-600">404</p>
      <h1 className="text-3xl font-extrabold text-ink-900">Page not found</h1>
      <p className="max-w-md text-sm text-ink-700/70">
        The page you&rsquo;re looking for doesn&rsquo;t exist or may have moved.
      </p>
      <Link to="/" className="btn-primary mt-2">
        Back to home
      </Link>
    </div>
  )
}
