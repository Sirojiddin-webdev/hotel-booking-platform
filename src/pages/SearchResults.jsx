import { useEffect, useMemo, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import SearchBar from '../components/SearchBar.jsx'
import HotelCard from '../components/HotelCard.jsx'
import FilterSidebar from '../components/FilterSidebar.jsx'
import LoadingSpinner from '../components/LoadingSpinner.jsx'
import EmptyState from '../components/EmptyState.jsx'
import hotels from '../data/hotels.json'

const priceBounds = {
  min: Math.min(...hotels.map((hotel) => hotel.pricePerNight)),
  max: Math.max(...hotels.map((hotel) => hotel.pricePerNight)),
}

const amenityOptions = [...new Set(hotels.flatMap((hotel) => hotel.amenities))].sort()

function matchesDestination(hotel, destination) {
  if (!destination) return true
  const needle = destination.trim().toLowerCase()
  if (!needle) return true
  return [hotel.name, hotel.city, hotel.country, hotel.location]
    .join(' ')
    .toLowerCase()
    .includes(needle)
}

export default function SearchResults() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [isLoading, setIsLoading] = useState(true)
  const [showMobileFilters, setShowMobileFilters] = useState(false)
  const [filters, setFilters] = useState({
    maxPrice: priceBounds.max,
    minRating: 0,
    amenities: [],
  })

  const destination = searchParams.get('destination') ?? ''
  const checkIn = searchParams.get('checkIn') ?? ''
  const checkOut = searchParams.get('checkOut') ?? ''
  const guests = searchParams.get('guests') ?? '2'

  useEffect(() => {
    setIsLoading(true)
    const timer = setTimeout(() => setIsLoading(false), 450)
    return () => clearTimeout(timer)
  }, [destination, checkIn, checkOut, guests])

  const destinationResults = useMemo(
    () => hotels.filter((hotel) => matchesDestination(hotel, destination)),
    [destination],
  )

  const filteredHotels = useMemo(() => {
    return destinationResults.filter((hotel) => {
      if (hotel.pricePerNight > filters.maxPrice) return false
      if (hotel.rating < filters.minRating) return false
      if (
        filters.amenities.length > 0 &&
        !filters.amenities.every((amenity) => hotel.amenities.includes(amenity))
      ) {
        return false
      }
      return true
    })
  }, [destinationResults, filters])

  const detailQueryString = new URLSearchParams({ checkIn, checkOut, guests }).toString()

  const handleSearch = (params) => {
    setSearchParams(params)
  }

  const handleResetFilters = () => {
    setFilters({ maxPrice: priceBounds.max, minRating: 0, amenities: [] })
  }

  return (
    <div className="container-page py-10">
      <SearchBar
        initialValues={{ destination, checkIn, checkOut, guests: Number(guests) }}
        onSearch={handleSearch}
      />

      <div className="mt-8 flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold text-ink-900">
            {destination ? `Stays in "${destination}"` : 'All stays'}
          </h1>
          <p className="mt-1 text-sm text-ink-700/70">
            {isLoading
              ? 'Searching...'
              : `${filteredHotels.length} ${filteredHotels.length === 1 ? 'stay' : 'stays'} found`}
          </p>
        </div>
        <button
          type="button"
          onClick={() => setShowMobileFilters((open) => !open)}
          className="btn-outline lg:hidden"
        >
          Filters
        </button>
      </div>

      <div className="mt-6 grid gap-8 lg:grid-cols-[280px_1fr]">
        <div className={`${showMobileFilters ? 'block' : 'hidden'} lg:block`}>
          <FilterSidebar
            amenityOptions={amenityOptions}
            filters={filters}
            onChange={setFilters}
            onReset={handleResetFilters}
            priceBounds={priceBounds}
          />
        </div>

        <div>
          {isLoading ? (
            <LoadingSpinner label="Finding the best stays for you..." />
          ) : filteredHotels.length === 0 ? (
            <EmptyState
              title="No hotels found for this search"
              description="Try a different destination, widen your price range, or clear some filters."
              actionLabel="Reset filters"
              onAction={handleResetFilters}
            />
          ) : (
            <div className="grid gap-6">
              {filteredHotels.map((hotel) => (
                <HotelCard key={hotel.id} hotel={hotel} queryString={detailQueryString} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
