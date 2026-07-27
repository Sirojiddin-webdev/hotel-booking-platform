export default function LoadingSpinner({ label = 'Loading hotels...' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-3 py-20 text-ink-700">
      <span className="h-10 w-10 animate-spin rounded-full border-4 border-sand-200 border-t-terracotta-500" />
      <p className="text-sm font-medium">{label}</p>
    </div>
  )
}
