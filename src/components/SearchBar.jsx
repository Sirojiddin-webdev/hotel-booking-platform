import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import GuestStepper from './GuestStepper.jsx'
import { addDaysISO, todayISO } from '../utils/format.js'

export default function SearchBar({ initialValues, onSearch, className = '' }) {
  const navigate = useNavigate()
  const today = todayISO()

  const [destination, setDestination] = useState(initialValues?.destination ?? '')
  const [checkIn, setCheckIn] = useState(initialValues?.checkIn ?? today)
  const [checkOut, setCheckOut] = useState(initialValues?.checkOut ?? addDaysISO(today, 2))
  const [guests, setGuests] = useState(initialValues?.guests ?? 2)
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()

    if (checkOut <= checkIn) {
      setError('Check-out date must be after the check-in date.')
      return
    }
    setError('')

    const params = {
      destination: destination.trim(),
      checkIn,
      checkOut,
      guests: String(guests),
    }

    if (onSearch) {
      onSearch(params)
      return
    }

    navigate(`/search?${new URLSearchParams(params).toString()}`)
  }

  return (
    <form
      onSubmit={handleSubmit}
      className={`card grid gap-4 p-5 sm:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr_auto] lg:items-end ${className}`}
    >
      <div>
        <label htmlFor="destination" className="field-label">
          Destination
        </label>
        <input
          id="destination"
          type="text"
          value={destination}
          onChange={(event) => setDestination(event.target.value)}
          placeholder="Where are you going?"
          className="input-field"
        />
      </div>

      <div>
        <label htmlFor="check-in" className="field-label">
          Check-in
        </label>
        <input
          id="check-in"
          type="date"
          value={checkIn}
          min={today}
          onChange={(event) => setCheckIn(event.target.value)}
          className="input-field"
        />
      </div>

      <div>
        <label htmlFor="check-out" className="field-label">
          Check-out
        </label>
        <input
          id="check-out"
          type="date"
          value={checkOut}
          min={checkIn}
          onChange={(event) => setCheckOut(event.target.value)}
          className="input-field"
        />
      </div>

      <GuestStepper value={guests} onChange={setGuests} />

      <button type="submit" className="btn-primary h-[42px] w-full lg:w-auto">
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2" className="h-4 w-4">
          <circle cx="9" cy="9" r="6" />
          <path d="M18 18l-4.5-4.5" strokeLinecap="round" />
        </svg>
        Search
      </button>

      {error && (
        <p className="col-span-full text-sm font-medium text-terracotta-600">{error}</p>
      )}
    </form>
  )
}
