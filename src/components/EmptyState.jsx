export default function EmptyState({
  title = 'No hotels found',
  description = 'Try adjusting your search or filters.',
  actionLabel,
  onAction,
}) {
  return (
    <div className="card flex flex-col items-center gap-3 px-6 py-16 text-center">
      <span className="flex h-14 w-14 items-center justify-center rounded-full bg-sand-100 text-teal-700">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-7 w-7">
          <circle cx="11" cy="11" r="7" />
          <path d="M21 21l-4.3-4.3" strokeLinecap="round" />
        </svg>
      </span>
      <h3 className="text-lg font-bold text-ink-900">{title}</h3>
      <p className="max-w-sm text-sm text-ink-700/70">{description}</p>
      {actionLabel && (
        <button type="button" onClick={onAction} className="btn-primary mt-2">
          {actionLabel}
        </button>
      )}
    </div>
  )
}
