import { useMemo, useState } from 'react'
import { Link, useParams, useSearchParams } from 'react-router-dom'
import StarRating from '../components/StarRating.jsx'
import EmptyState from '../components/EmptyState.jsx'
import hotels from '../data/hotels.json'
import { hotelGallery } from '../utils/images.js'
import { formatCurrency } from '../utils/format.js'

const sampleReviews = [
  {
    author: 'Amelia R.',
    rating: 5,
    date: 'March 2026',
    comment:
      'Every detail felt considered, from the room to the breakfast spread. We would book again without hesitation.',
  },
  {
    author: 'Daniyar K.',
    rating: 4,
    date: 'January 2026',
    comment:
      'Great location and friendly staff. The room was a little smaller than expected, but very clean and comfortable.',
  },
  {
    author: 'Priya S.',
    rating: 5,
    date: 'November 2025',
    comment: 'The views alone are worth it. Booking was simple and the front desk was quick to help.',
  },
]

export default function HotelDetail() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const hotel = useMemo(() => hotels.find((item) => item.id === id), [id])
  const [activeImage, setActiveImage] = useState(0)

  if (!hotel) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title="Hotel not found"
          description="This stay may have been removed or the link is incorrect."
        />
        <div className="mt-6 text-center">
          <Link to="/search" className="btn-primary">
            Back to search
          </Link>
        </div>
      </div>
    )
  }

  const images = hotelGallery(hotel)
  const queryString = searchParams.toString()

  const bookHref = (roomId) => {
    const params = new URLSearchParams(searchParams)
    params.set('roomId', roomId)
    return `/hotel/${hotel.id}/book?${params.toString()}`
  }

  return (
    <div className="container-page py-10">
      <Link
        to={`/search${queryString ? `?${queryString}` : ''}`}
        className="inline-flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700"
      >
        &larr; Back to results
      </Link>

      <div className="mt-4 flex flex-col justify-between gap-2 sm:flex-row sm:items-start">
        <div>
          <h1 className="text-3xl font-extrabold text-ink-900">{hotel.name}</h1>
          <p className="mt-1 flex items-center gap-1 text-sm text-ink-700/70">
            <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-teal-600">
              <path d="M10 1.5a6 6 0 0 0-6 6c0 4.2 6 10.5 6 10.5s6-6.3 6-10.5a6 6 0 0 0-6-6zm0 8.25a2.25 2.25 0 1 1 0-4.5 2.25 2.25 0 0 1 0 4.5z" />
            </svg>
            {hotel.location}
          </p>
          <div className="mt-2">
            <StarRating rating={hotel.rating} reviewCount={hotel.reviewCount} size="lg" />
          </div>
        </div>
        <div className="text-left sm:text-right">
          <span className="text-2xl font-bold text-terracotta-600">
            {formatCurrency(hotel.pricePerNight)}
          </span>
          <span className="text-sm text-ink-700/60"> / night starting</span>
        </div>
      </div>

      <div className="mt-6">
        <img
          src={images[activeImage]}
          alt={`${hotel.name} view ${activeImage + 1}`}
          className="h-64 w-full rounded-2xl object-cover sm:h-96"
        />
        <div className="mt-3 flex gap-3 overflow-x-auto pb-1 scrollbar-thin">
          {images.map((image, index) => (
            <button
              key={image}
              type="button"
              onClick={() => setActiveImage(index)}
              className={`shrink-0 overflow-hidden rounded-xl border-2 transition-colors ${
                activeImage === index ? 'border-terracotta-500' : 'border-transparent'
              }`}
            >
              <img
                src={image}
                alt={`${hotel.name} thumbnail ${index + 1}`}
                className="h-20 w-28 object-cover"
              />
            </button>
          ))}
        </div>
      </div>

      <div className="mt-10 grid gap-10 lg:grid-cols-[2fr_1fr]">
        <div>
          <section>
            <h2 className="text-xl font-bold text-ink-900">About this stay</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-700/80">{hotel.description}</p>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-ink-900">Amenities</h2>
            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-3">
              {hotel.amenities.map((amenity) => (
                <div
                  key={amenity}
                  className="flex items-center gap-2 rounded-xl bg-sand-100 px-3 py-2 text-sm text-ink-800"
                >
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4 shrink-0 text-teal-600">
                    <path d="M4 10l4 4 8-8" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  {amenity}
                </div>
              ))}
            </div>
          </section>

          <section className="mt-8">
            <h2 className="text-xl font-bold text-ink-900">
              Guest reviews ({hotel.reviewCount})
            </h2>
            <div className="mt-3 grid gap-4">
              {sampleReviews.map((review) => (
                <div key={review.author} className="card p-4">
                  <div className="flex items-center justify-between">
                    <span className="font-semibold text-ink-900">{review.author}</span>
                    <span className="text-xs text-ink-700/60">{review.date}</span>
                  </div>
                  <div className="mt-1">
                    <StarRating rating={review.rating} />
                  </div>
                  <p className="mt-2 text-sm text-ink-700/80">{review.comment}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        <aside>
          <h2 className="text-xl font-bold text-ink-900">Choose a room</h2>
          <div className="mt-3 flex flex-col gap-4">
            {hotel.roomTypes.map((room) => (
              <div key={room.id} className="card p-4">
                <h3 className="font-bold text-ink-900">{room.name}</h3>
                <p className="mt-1 text-sm text-ink-700/70">{room.description}</p>
                <p className="mt-2 flex items-center gap-1 text-xs font-medium text-ink-700/70">
                  <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4 text-teal-600">
                    <path d="M10 2a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7zM3 17a7 7 0 0 1 14 0v1H3v-1z" />
                  </svg>
                  Sleeps {room.capacity}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <div>
                    <span className="text-lg font-bold text-terracotta-600">
                      {formatCurrency(room.price)}
                    </span>
                    <span className="text-xs text-ink-700/60"> / night</span>
                  </div>
                  <Link to={bookHref(room.id)} className="btn-primary">
                    Book
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </aside>
      </div>
    </div>
  )
}
