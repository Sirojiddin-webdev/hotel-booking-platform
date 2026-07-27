import { useMemo, useState } from 'react'
import { Link, useNavigate, useParams, useSearchParams } from 'react-router-dom'
import GuestStepper from '../components/GuestStepper.jsx'
import EmptyState from '../components/EmptyState.jsx'
import hotels from '../data/hotels.json'
import { hotelThumbnail } from '../utils/images.js'
import { formatCurrency, formatDate, nightsBetween, todayISO, addDaysISO } from '../utils/format.js'
import { calculatePriceBreakdown, generateConfirmationCode, saveBooking } from '../utils/booking.js'

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
const phonePattern = /^[0-9+\-\s()]{7,20}$/

export default function Booking() {
  const { id } = useParams()
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const hotel = useMemo(() => hotels.find((item) => item.id === id), [id])
  const roomId = searchParams.get('roomId')
  const room = useMemo(() => {
    if (!hotel) return null
    return hotel.roomTypes.find((item) => item.id === roomId) ?? hotel.roomTypes[0]
  }, [hotel, roomId])

  const today = todayISO()
  const [checkIn, setCheckIn] = useState(searchParams.get('checkIn') || today)
  const [checkOut, setCheckOut] = useState(
    searchParams.get('checkOut') || addDaysISO(today, 2),
  )
  const [guests, setGuests] = useState(Number(searchParams.get('guests')) || 2)
  const [form, setForm] = useState({ name: '', email: '', phone: '' })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  if (!hotel || !room) {
    return (
      <div className="container-page py-16">
        <EmptyState
          title="Booking unavailable"
          description="We couldn't find this hotel or room. Please start a new search."
        />
        <div className="mt-6 text-center">
          <Link to="/search" className="btn-primary">
            Back to search
          </Link>
        </div>
      </div>
    )
  }

  const nights = nightsBetween(checkIn, checkOut)
  const { subtotal, taxes, total, taxRate } = calculatePriceBreakdown(room.price, nights)

  const updateField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }))
    setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const validate = () => {
    const nextErrors = {}

    if (checkOut <= checkIn) {
      nextErrors.dates = 'Check-out date must be after the check-in date.'
    }
    if (!form.name.trim()) {
      nextErrors.name = 'Full name is required.'
    }
    if (!form.email.trim() || !emailPattern.test(form.email.trim())) {
      nextErrors.email = 'Enter a valid email address.'
    }
    if (!form.phone.trim() || !phonePattern.test(form.phone.trim())) {
      nextErrors.phone = 'Enter a valid phone number.'
    }

    setErrors(nextErrors)
    return Object.keys(nextErrors).length === 0
  }

  const handleSubmit = (event) => {
    event.preventDefault()
    if (!validate()) return

    setIsSubmitting(true)

    const booking = {
      confirmationCode: generateConfirmationCode(),
      hotelId: hotel.id,
      hotelName: hotel.name,
      hotelLocation: hotel.location,
      hotelImage: hotelThumbnail(hotel),
      roomName: room.name,
      roomPrice: room.price,
      checkIn,
      checkOut,
      guests,
      nights,
      subtotal,
      taxes,
      taxRate,
      total,
      guest: { ...form, name: form.name.trim(), email: form.email.trim(), phone: form.phone.trim() },
      bookedAt: new Date().toISOString(),
    }

    saveBooking(booking)
    navigate('/confirmation')
  }

  return (
    <div className="container-page py-10">
      <Link
        to={`/hotel/${hotel.id}?${searchParams.toString()}`}
        className="inline-flex items-center gap-1 text-sm font-semibold text-teal-600 hover:text-teal-700"
      >
        &larr; Back to {hotel.name}
      </Link>

      <h1 className="mt-3 text-3xl font-extrabold text-ink-900">Confirm your booking</h1>

      <div className="mt-8 grid gap-8 lg:grid-cols-[1.6fr_1fr]">
        <form onSubmit={handleSubmit} className="card flex flex-col gap-6 p-6">
          <section>
            <h2 className="text-base font-bold text-ink-900">Stay details</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="checkIn" className="field-label">
                  Check-in
                </label>
                <input
                  id="checkIn"
                  type="date"
                  value={checkIn}
                  min={today}
                  onChange={(event) => setCheckIn(event.target.value)}
                  className="input-field"
                />
              </div>
              <div>
                <label htmlFor="checkOut" className="field-label">
                  Check-out
                </label>
                <input
                  id="checkOut"
                  type="date"
                  value={checkOut}
                  min={checkIn}
                  onChange={(event) => setCheckOut(event.target.value)}
                  className="input-field"
                />
              </div>
              <GuestStepper value={guests} onChange={setGuests} max={room.capacity + 2} />
            </div>
            {errors.dates && (
              <p className="mt-2 text-sm font-medium text-terracotta-600">{errors.dates}</p>
            )}
          </section>

          <section className="border-t border-ink-800/10 pt-6">
            <h2 className="text-base font-bold text-ink-900">Guest details</h2>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div className="sm:col-span-2">
                <label htmlFor="name" className="field-label">
                  Full name
                </label>
                <input
                  id="name"
                  type="text"
                  value={form.name}
                  onChange={(event) => updateField('name', event.target.value)}
                  placeholder="Jane Doe"
                  className="input-field"
                />
                {errors.name && (
                  <p className="mt-1 text-xs font-medium text-terracotta-600">{errors.name}</p>
                )}
              </div>
              <div>
                <label htmlFor="email" className="field-label">
                  Email address
                </label>
                <input
                  id="email"
                  type="email"
                  value={form.email}
                  onChange={(event) => updateField('email', event.target.value)}
                  placeholder="jane@example.com"
                  className="input-field"
                />
                {errors.email && (
                  <p className="mt-1 text-xs font-medium text-terracotta-600">{errors.email}</p>
                )}
              </div>
              <div>
                <label htmlFor="phone" className="field-label">
                  Phone number
                </label>
                <input
                  id="phone"
                  type="tel"
                  value={form.phone}
                  onChange={(event) => updateField('phone', event.target.value)}
                  placeholder="+1 555 123 4567"
                  className="input-field"
                />
                {errors.phone && (
                  <p className="mt-1 text-xs font-medium text-terracotta-600">{errors.phone}</p>
                )}
              </div>
            </div>
          </section>

          <button type="submit" disabled={isSubmitting} className="btn-primary mt-2 justify-center py-3">
            {isSubmitting ? 'Confirming...' : 'Confirm booking'}
          </button>
        </form>

        <aside className="card h-fit p-6">
          <div className="flex gap-3">
            <img
              src={hotelThumbnail(hotel, 160, 160)}
              alt={hotel.name}
              className="h-16 w-16 rounded-xl object-cover"
            />
            <div>
              <h3 className="font-bold text-ink-900">{hotel.name}</h3>
              <p className="text-xs text-ink-700/70">{hotel.location}</p>
              <p className="mt-1 text-xs font-semibold text-teal-700">{room.name}</p>
            </div>
          </div>

          <dl className="mt-5 space-y-2 border-t border-ink-800/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-700/70">Check-in</dt>
              <dd className="font-medium text-ink-900">{formatDate(checkIn)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-700/70">Check-out</dt>
              <dd className="font-medium text-ink-900">{formatDate(checkOut)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-700/70">Guests</dt>
              <dd className="font-medium text-ink-900">{guests}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-700/70">Nights</dt>
              <dd className="font-medium text-ink-900">{nights || '—'}</dd>
            </div>
          </dl>

          <dl className="mt-4 space-y-2 border-t border-ink-800/10 pt-4 text-sm">
            <div className="flex justify-between">
              <dt className="text-ink-700/70">
                {formatCurrency(room.price)} &times; {nights || 0} nights
              </dt>
              <dd className="font-medium text-ink-900">{formatCurrency(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-ink-700/70">Taxes &amp; fees ({Math.round(taxRate * 100)}%)</dt>
              <dd className="font-medium text-ink-900">{formatCurrency(taxes)}</dd>
            </div>
            <div className="flex justify-between border-t border-ink-800/10 pt-2 text-base font-bold text-ink-900">
              <dt>Total</dt>
              <dd>{formatCurrency(total)}</dd>
            </div>
          </dl>
        </aside>
      </div>
    </div>
  )
}
