export default function CategoryFilter({ selectedCategory, onCategoryChange, onReset }) {
  const categories = ['All', 'Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Health', 'Education', 'Other']

  return (
    <div className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg shadow-slate-950/20">
      <h2 className="mb-3 text-sm font-semibold uppercase tracking-[0.3em] text-slate-400">Category</h2>
      <div className="flex flex-wrap gap-2">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            onClick={() => onCategoryChange(category)}
            className={`rounded-2xl px-4 py-2 text-sm font-medium transition ${
              selectedCategory === category
                ? 'bg-cyan-500 text-slate-950'
                : 'bg-slate-800 text-slate-200 hover:bg-slate-700'
            }`}
          >
            {category}
          </button>
        ))}
      </div>
      <button
        type="button"
        onClick={onReset}
        className="mt-4 rounded-2xl border border-slate-700 px-4 py-2 text-sm text-slate-200 transition hover:border-cyan-500"
      >
        Reset Filters
      </button>
    </div>
  )
}
