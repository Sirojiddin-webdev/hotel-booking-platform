import { Link } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import HotelCard from '../components/HotelCard.jsx'
import hotels from '../data/hotels.json'
import { picsumUrl } from '../utils/images.js'

const features = [
  {
    title: 'Handpicked stays',
    description: 'Every hotel is reviewed for quality, comfort, and location before it makes our list.',
    icon: (
      <path d="M12 3l7 4v5c0 5-3.5 8-7 9-3.5-1-7-4-7-9V7l7-4z" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Transparent pricing',
    description: 'See the full price breakdown, including taxes, before you confirm your booking.',
    icon: (
      <path d="M12 1v22M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H7" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
  {
    title: 'Book in minutes',
    description: 'A simple, guided flow gets you from search to confirmed booking in just a few steps.',
    icon: (
      <path d="M12 8v4l3 3M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18z" strokeLinecap="round" strokeLinejoin="round" />
    ),
  },
]

const featuredHotels = [...hotels]
  .sort((a, b) => b.rating - a.rating)
  .slice(0, 3)

export default function Home() {
  return (
    <div>
      <section className="relative overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={picsumUrl('wanderly-hero', 1920, 1080)}
            alt="Scenic travel destination"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-ink-900/70 via-ink-900/50 to-cream-50" />
        </div>

        <div className="container-page relative py-20 sm:py-28">
          <p className="text-sm font-semibold uppercase tracking-widest text-terracotta-400">
            Find your next stay
          </p>
          <h1 className="mt-3 max-w-2xl text-4xl font-extrabold leading-tight text-white sm:text-5xl">
            Beautiful hotels, unforgettable trips, booked in minutes.
          </h1>
          <p className="mt-4 max-w-xl text-base text-cream-100/90">
            Search thousands of curated stays across the world&rsquo;s most inspiring
            destinations, and book with confidence.
          </p>

          <div className="mt-8">
            <SearchBar />
          </div>
        </div>
      </section>

      <section className="container-page py-14">
        <div className="grid gap-6 sm:grid-cols-3">
          {features.map((feature) => (
            <div key={feature.title} className="card flex flex-col gap-3 p-6">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-terracotta-50 text-terracotta-600">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" className="h-6 w-6">
                  {feature.icon}
                </svg>
              </span>
              <h3 className="text-base font-bold text-ink-900">{feature.title}</h3>
              <p className="text-sm text-ink-700/70">{feature.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="container-page pb-20">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 className="text-2xl font-bold text-ink-900">Top rated stays</h2>
            <p className="mt-1 text-sm text-ink-700/70">
              Guest favorites with outstanding reviews.
            </p>
          </div>
          <Link to="/search" className="hidden text-sm font-semibold text-teal-600 hover:text-teal-700 sm:inline">
            View all stays &rarr;
          </Link>
        </div>

        <div className="mt-6 grid gap-6">
          {featuredHotels.map((hotel) => (
            <HotelCard key={hotel.id} hotel={hotel} />
          ))}
        </div>

        <div className="mt-8 text-center sm:hidden">
          <Link to="/search" className="btn-outline">
            View all stays
          </Link>
        </div>
      </section>
    </div>
  )
}
