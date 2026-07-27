export default function StarRating({ rating, reviewCount, size = 'sm' }) {
  const rounded = Math.round(rating * 2) / 2
  const starSize = size === 'lg' ? 'h-5 w-5' : 'h-4 w-4'

  return (
    <div className="flex items-center gap-1.5">
      <div className="flex items-center" aria-hidden="true">
        {Array.from({ length: 5 }, (_, index) => {
          const position = index + 1
          const fillPercent =
            rounded >= position ? 100 : rounded >= position - 0.5 ? 50 : 0
          return (
            <span key={index} className={`relative ${starSize}`}>
              <svg viewBox="0 0 20 20" className={`${starSize} text-ink-800/15`} fill="currentColor">
                <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6z" />
              </svg>
              <span
                className="absolute inset-0 overflow-hidden"
                style={{ width: `${fillPercent}%` }}
              >
                <svg viewBox="0 0 20 20" className={`${starSize} text-terracotta-500`} fill="currentColor">
                  <path d="M10 1.5l2.6 5.6 6.1.6-4.6 4.1 1.3 6-5.4-3.1-5.4 3.1 1.3-6-4.6-4.1 6.1-.6z" />
                </svg>
              </span>
            </span>
          )
        })}
      </div>
      <span className="text-sm font-semibold text-ink-800">{rating.toFixed(1)}</span>
      {reviewCount != null && (
        <span className="text-sm text-ink-700/60">({reviewCount} reviews)</span>
      )}
    </div>
  )
}
