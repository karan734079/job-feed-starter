export default function EmptyState({ onReset }: { onReset: () => void }) {
  return (
    <div className="rounded-xl border border-dashed border-slate-300 bg-white px-4 py-10 text-center">
      <h2 className="text-lg font-semibold text-slate-900">No jobs match your filters</h2>
      <p className="mt-1 text-base text-slate-600">
        Try a different city or a shorter search term.
      </p>
      <button
        type="button"
        onClick={onReset}
        className="mt-4 h-11 rounded-lg bg-indigo-700 px-5 text-base font-medium text-white hover:bg-indigo-800 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-700"
      >
        Clear filters
      </button>
    </div>
  )
}
