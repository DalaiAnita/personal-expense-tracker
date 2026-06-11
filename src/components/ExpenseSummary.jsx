export default function ExpenseSummary({ expenses }) {
  const totalAmount = expenses.reduce((sum, item) => sum + Number(item.amount), 0)

  const categoryTotals = expenses.reduce((acc, item) => {
    acc[item.category] = (acc[item.category] || 0) + Number(item.amount)
    return acc
  }, {})

  const monthlyTotals = expenses.reduce((acc, item) => {
    const month = item.date.slice(0, 7)
    acc[month] = (acc[month] || 0) + Number(item.amount)
    return acc
  }, {})

  const highestCategory = Object.entries(categoryTotals).sort((a, b) => b[1] - a[1])[0]

  return (
    <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
      <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg shadow-slate-950/20">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Total Expenses</p>
        <p className="mt-4 text-4xl font-semibold text-cyan-300">${totalAmount.toFixed(2)}</p>
        <p className="mt-2 text-sm text-slate-400">{expenses.length} recorded items</p>
      </article>

      <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg shadow-slate-950/20">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Highest Category</p>
        <p className="mt-4 text-2xl font-semibold text-slate-100">
          {highestCategory ? highestCategory[0] : 'No expenses'}
        </p>
        <p className="mt-2 text-sm text-slate-400">
          {highestCategory ? `$${highestCategory[1].toFixed(2)}` : 'Add expenses to populate this card.'}
        </p>
      </article>

      <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg shadow-slate-950/20">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Monthly Summary</p>
        <div className="mt-4 space-y-3">
          {Object.entries(monthlyTotals).length ? (
            Object.entries(monthlyTotals).map(([month, amount]) => (
              <div key={month} className="flex items-center justify-between text-sm text-slate-100">
                <span>{month}</span>
                <span className="font-semibold text-cyan-300">${amount.toFixed(2)}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-400">No month data yet.</p>
          )}
        </div>
      </article>

      <article className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-lg shadow-slate-950/20">
        <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Category Breakdown</p>
        <div className="mt-4 space-y-3">
          {Object.entries(categoryTotals).length ? (
            Object.entries(categoryTotals).map(([category, amount]) => (
              <div key={category} className="flex items-center justify-between text-sm text-slate-100">
                <span>{category}</span>
                <span className="font-semibold text-cyan-300">${amount.toFixed(2)}</span>
              </div>
            ))
          ) : (
            <p className="text-sm text-slate-400">Add expenses to see category totals.</p>
          )}
        </div>
      </article>
    </section>
  )
}
