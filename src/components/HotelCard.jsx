import { Link } from 'react-router-dom'
import StarRating from './StarRating.jsx'
import { hotelThumbnail } from '../utils/images.js'
import { formatCurrency } from '../utils/format.js'

export default function HotelCard({ hotel, queryString = '' }) {
  const detailHref = `/hotel/${hotel.id}${queryString ? `?${queryString}` : ''}`

  return (
    <article className="card group flex flex-col overflow-hidden transition-shadow hover:shadow-md sm:flex-row">
      <div className="relative h-56 w-full shrink-0 overflow-hidden sm:h-auto sm:w-64">
        <img
          src={hotelThumbnail(hotel)}
          alt={`${hotel.name} in ${hotel.location}`}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-semibold text-teal-700">
          {hotel.city}
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-between gap-3 p-5">
        <div>
          <div className="flex items-start justify-between gap-3">
            <h3 className="text-lg font-bold text-ink-900">{hotel.name}</h3>
          </div>
          <p className="mt-0.5 flex items-center gap-1 text-sm text-ink-700/70">
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-teal-600">
              <path d="M10 1.5a6 6 0 0 0-6 6c0 4.2 6 10.5 6 10.5s6-6.3 6-10.5a6 6 0 0 0-6-6zm0 8.25a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5z" />
            </svg>
            {hotel.location}
          </p>

          <div className="mt-2">
            <StarRating rating={hotel.rating} reviewCount={hotel.reviewCount} />
          </div>

          <div className="mt-3 flex flex-wrap gap-1.5">
            {hotel.amenities.slice(0, 3).map((amenity) => (
              <span
                key={amenity}
                className="rounded-full bg-sand-100 px-2.5 py-1 text-xs font-medium text-ink-700"
              >
                {amenity}
              </span>
            ))}
            {hotel.amenities.length > 3 && (
              <span className="rounded-full bg-sand-100 px-2.5 py-1 text-xs font-medium text-ink-700">
                +{hotel.amenities.length - 3} more
              </span>
            )}
          </div>
        </div>

        <div className="flex items-end justify-between border-t border-ink-800/10 pt-3">
          <div>
            <span className="text-xl font-bold text-terracotta-600">
              {formatCurrency(hotel.pricePerNight)}
            </span>
            <span className="text-sm text-ink-700/60"> / night</span>
          </div>
          <Link to={detailHref} className="btn-secondary">
            View
          </Link>
        </div>
      </div>
    </article>
  )
}
