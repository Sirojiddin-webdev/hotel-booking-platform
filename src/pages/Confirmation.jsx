import { useEffect, useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { loadBooking } from '../utils/booking.js'
import { formatCurrency, formatDate } from '../utils/format.js'

export default function Confirmation() {
  const navigate = useNavigate()
  const [booking] = useState(() => loadBooking())

  useEffect(() => {
    if (!booking) {
      navigate('/', { replace: true })
    }
  }, [booking, navigate])

  if (!booking) {
    return null
  }

  return (
    <div className="container-page max-w-2xl py-12">
      <div className="flex flex-col items-center text-center">
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-teal-100 text-teal-700">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="h-8 w-8">
            <path d="M4 12l5 5 11-11" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </span>
        <h1 className="mt-4 text-3xl font-extrabold text-ink-900">Booking confirmed!</h1>
        <p className="mt-2 text-sm text-ink-700/70">
          A confirmation has been sent to {booking.guest.email}. We can&rsquo;t wait to host you.
        </p>

        <div className="mt-4 rounded-full bg-terracotta-50 px-5 py-2 text-sm font-semibold tracking-wide text-terracotta-600">
          Confirmation code: {booking.confirmationCode}
        </div>
      </div>

      <div className="card mt-8 p-6">
        <div className="flex gap-4">
          <img
            src={booking.hotelImage}
            alt={booking.hotelName}
            className="h-20 w-20 rounded-xl object-cover"
          />
          <div>
            <h2 className="text-lg font-bold text-ink-900">{booking.hotelName}</h2>
            <p className="text-sm text-ink-700/70">{booking.hotelLocation}</p>
            <p className="mt-1 text-sm font-semibold text-teal-700">{booking.roomName}</p>
          </div>
        </div>

        <dl className="mt-6 grid grid-cols-2 gap-y-3 border-t border-ink-800/10 pt-4 text-sm sm:grid-cols-4">
          <div>
            <dt className="text-xs uppercase tracking-wide text-ink-700/60">Check-in</dt>
            <dd className="mt-0.5 font-semibold text-ink-900">{formatDate(booking.checkIn)}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-ink-700/60">Check-out</dt>
            <dd className="mt-0.5 font-semibold text-ink-900">{formatDate(booking.checkOut)}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-ink-700/60">Guests</dt>
            <dd className="mt-0.5 font-semibold text-ink-900">{booking.guests}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-ink-700/60">Nights</dt>
            <dd className="mt-0.5 font-semibold text-ink-900">{booking.nights}</dd>
          </div>
        </dl>

        <div className="mt-6 border-t border-ink-800/10 pt-4">
          <h3 className="text-sm font-bold text-ink-900">Guest details</h3>
          <dl className="mt-2 space-y-1 text-sm text-ink-700/80">
            <div className="flex justify-between">
              <dt>Name</dt>
              <dd className="font-medium text-ink-900">{booking.guest.name}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Email</dt>
              <dd className="font-medium text-ink-900">{booking.guest.email}</dd>
            </div>
            <div className="flex justify-between">
              <dt>Phone</dt>
              <dd className="font-medium text-ink-900">{booking.guest.phone}</dd>
            </div>
          </dl>
        </div>

        <div className="mt-6 border-t border-ink-800/10 pt-4">
          <h3 className="text-sm font-bold text-ink-900">Price breakdown</h3>
          <dl className="mt-2 space-y-1.5 text-sm">
            <div className="flex justify-between text-ink-700/80">
              <dt>
                {formatCurrency(booking.roomPrice)} &times; {booking.nights} nights
              </dt>
              <dd>{formatCurrency(booking.subtotal)}</dd>
            </div>
            <div className="flex justify-between text-ink-700/80">
              <dt>Taxes &amp; fees</dt>
              <dd>{formatCurrency(booking.taxes)}</dd>
            </div>
            <div className="flex justify-between border-t border-ink-800/10 pt-2 text-base font-bold text-ink-900">
              <dt>Total paid</dt>
              <dd>{formatCurrency(booking.total)}</dd>
            </div>
          </dl>
        </div>
      </div>

      <div className="mt-8 flex justify-center">
        <Link to="/" className="btn-primary">
          Back to home
        </Link>
      </div>
    </div>
  )
}
