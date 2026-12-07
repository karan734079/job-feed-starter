interface FilterBarProps {
  cities: string[]
  city: string
  query: string
  canReset: boolean
  onCityChange: (city: string) => void
  onQueryChange: (query: string) => void
  onReset: () => void
}

const fieldClass =
  'block h-11 w-full rounded-lg border border-slate-300 bg-white px-3 text-base text-slate-900 ' +
  'placeholder:text-slate-500 focus-visible:border-indigo-600 focus-visible:outline-2 ' +
  'focus-visible:outline-offset-1 focus-visible:outline-indigo-600'

export default function FilterBar({
  cities,
  city,
  query,
  canReset,
  onCityChange,
  onQueryChange,
  onReset,
}: FilterBarProps) {
  return (
    <form
      role="search"
      aria-label="Filter jobs"
      onSubmit={(e) => e.preventDefault()}
      className="grid grid-cols-[1fr_auto] items-end gap-3 sm:grid-cols-[1fr_1.5fr_auto]"
    >
      <div className="col-span-2 sm:col-span-1">
        <label htmlFor="city" className="mb-1 block text-sm font-medium text-slate-700">
          City
        </label>
        <select
          id="city"
          value={city}
          onChange={(e) => onCityChange(e.target.value)}
          className={fieldClass}
        >
          <option value="">All cities</option>
          {cities.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="search" className="mb-1 block text-sm font-medium text-slate-700">
          Search roles
        </label>
        <input
          id="search"
          type="search"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="e.g. analyst"
          autoComplete="off"
          className={fieldClass}
        />
      </div>

      <button
        type="button"
        onClick={onReset}
        disabled={!canReset}
        className="h-11 rounded-lg border border-slate-300 bg-white px-4 text-base font-medium text-slate-700 hover:bg-slate-50 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-indigo-600 disabled:cursor-not-allowed disabled:text-slate-400 disabled:hover:bg-white"
      >
        Reset
      </button>
    </form>
  )
}
