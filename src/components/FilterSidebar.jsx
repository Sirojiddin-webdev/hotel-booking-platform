import { formatCurrency } from '../utils/format.js'

const ratingOptions = [4.5, 4, 3.5, 0]

export default function FilterSidebar({
  amenityOptions,
  filters,
  onChange,
  onReset,
  priceBounds,
}) {
  const { maxPrice, minRating, amenities } = filters

  const toggleAmenity = (amenity) => {
    const next = amenities.includes(amenity)
      ? amenities.filter((item) => item !== amenity)
      : [...amenities, amenity]
    onChange({ ...filters, amenities: next })
  }

  return (
    <aside className="card h-fit p-5">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-ink-900">Filters</h2>
        <button
          type="button"
          onClick={onReset}
          className="text-xs font-semibold text-teal-600 hover:text-teal-700"
        >
          Reset
        </button>
      </div>

      <div className="mt-5">
        <div className="flex items-center justify-between">
          <span className="field-label !mb-0">Max price / night</span>
          <span className="text-sm font-semibold text-ink-900">
            {formatCurrency(maxPrice)}
          </span>
        </div>
        <input
          type="range"
          min={priceBounds.min}
          max={priceBounds.max}
          step={10}
          value={maxPrice}
          onChange={(event) =>
            onChange({ ...filters, maxPrice: Number(event.target.value) })
          }
          className="mt-2 w-full accent-terracotta-500"
        />
        <div className="flex justify-between text-xs text-ink-700/60">
          <span>{formatCurrency(priceBounds.min)}</span>
          <span>{formatCurrency(priceBounds.max)}</span>
        </div>
      </div>

      <div className="mt-6">
        <span className="field-label">Minimum rating</span>
        <div className="flex flex-col gap-2">
          {ratingOptions.map((option) => (
            <label
              key={option}
              className="flex items-center gap-2 text-sm text-ink-800"
            >
              <input
                type="radio"
                name="minRating"
                checked={minRating === option}
                onChange={() => onChange({ ...filters, minRating: option })}
                className="h-4 w-4 accent-terracotta-500"
              />
              {option === 0 ? 'Any rating' : `${option}+ stars`}
            </label>
          ))}
        </div>
      </div>

      <div className="mt-6">
        <span className="field-label">Amenities</span>
        <div className="flex flex-col gap-2">
          {amenityOptions.map((amenity) => (
            <label key={amenity} className="flex items-center gap-2 text-sm text-ink-800">
              <input
                type="checkbox"
                checked={amenities.includes(amenity)}
                onChange={() => toggleAmenity(amenity)}
                className="h-4 w-4 rounded accent-terracotta-500"
              />
              {amenity}
            </label>
          ))}
        </div>
      </div>
    </aside>
  )
}
