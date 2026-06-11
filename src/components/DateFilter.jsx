export default function DateFilter({ filters, onFilterChange, onReset }) {
  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg shadow-slate-950/20">
      <div className="mb-4 flex items-center justify-between gap-3">
        <h2 className="text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Date Range</h2>
        <button
          type="button"
          onClick={onReset}
          className="rounded-2xl border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-500"
        >
          Reset
        </button>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-300">From</span>
          <input
            type="date"
            name="fromDate"
            value={filters.fromDate}
            onChange={(event) => onFilterChange({ ...filters, fromDate: event.target.value })}
            className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-500"
          />
        </label>
        <label className="block">
          <span className="mb-2 block text-sm font-semibold text-slate-300">To</span>
          <input
            type="date"
            name="toDate"
            value={filters.toDate}
            onChange={(event) => onFilterChange({ ...filters, toDate: event.target.value })}
            className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-500"
          />
        </label>
      </div>
    </div>
  )
}
