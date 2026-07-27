import { Link } from 'react-router-dom'

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="border-t border-ink-800/10 bg-teal-900 text-cream-100">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-white">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-terracotta-500 text-white">
              W
            </span>
            Wanderly
          </Link>
          <p className="mt-3 max-w-xs text-sm text-cream-100/70">
            Discover thoughtfully chosen hotels and stays around the world, and book your next
            trip in minutes.
          </p>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-cream-100/60">
            Explore
          </h3>
          <ul className="mt-4 space-y-2 text-sm">
            <li>
              <Link to="/" className="hover:text-terracotta-400">
                Home
              </Link>
            </li>
            <li>
              <Link to="/search" className="hover:text-terracotta-400">
                Search Hotels
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-cream-100/60">
            Company
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-cream-100/70">
            <li>About Wanderly</li>
            <li>Careers</li>
            <li>Press</li>
          </ul>
        </div>

        <div>
          <h3 className="text-sm font-semibold uppercase tracking-wide text-cream-100/60">
            Support
          </h3>
          <ul className="mt-4 space-y-2 text-sm text-cream-100/70">
            <li>Help Center</li>
            <li>Cancellation Options</li>
            <li>Contact Us</li>
          </ul>
        </div>
      </div>

      <div className="container-page flex flex-col items-center justify-between gap-2 border-t border-white/10 py-6 text-xs text-cream-100/60 sm:flex-row">
        <p>&copy; {year} Wanderly. All rights reserved.</p>
        <p>Built as a frontend portfolio project.</p>
      </div>
    </footer>
  )
}
