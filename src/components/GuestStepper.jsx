export default function GuestStepper({ value, onChange, min = 1, max = 10, label = 'Guests' }) {
  const decrease = () => onChange(Math.max(min, value - 1))
  const increase = () => onChange(Math.min(max, value + 1))

  return (
    <div>
      <span className="field-label">{label}</span>
      <div className="flex items-center justify-between rounded-xl border border-ink-800/15 bg-white px-3 py-2">
        <button
          type="button"
          onClick={decrease}
          disabled={value <= min}
          aria-label="Decrease guest count"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-800/15 text-ink-800 transition-colors hover:bg-sand-100 disabled:opacity-30"
        >
          &minus;
        </button>
        <span className="text-sm font-semibold text-ink-900">
          {value} {value === 1 ? 'Guest' : 'Guests'}
        </span>
        <button
          type="button"
          onClick={increase}
          disabled={value >= max}
          aria-label="Increase guest count"
          className="flex h-8 w-8 items-center justify-center rounded-full border border-ink-800/15 text-ink-800 transition-colors hover:bg-sand-100 disabled:opacity-30"
        >
          +
        </button>
      </div>
    </div>
  )
}
