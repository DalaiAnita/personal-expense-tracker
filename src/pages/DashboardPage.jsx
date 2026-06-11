import ExpenseSummary from '../components/ExpenseSummary'
import LoadingSpinner from '../components/LoadingSpinner'
import { useAuth } from '../hooks/useAuth'
import { useExpenses } from '../hooks/useExpenses'

export default function DashboardPage() {
  const { user, isAdmin } = useAuth()
  const { expenses, loading, error } = useExpenses()

  const visibleExpenses = isAdmin ? expenses : expenses.filter((expense) => expense.createdBy === user.email)

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="mb-8 rounded-[2rem] border border-slate-800 bg-slate-950/95 p-8 shadow-2xl shadow-slate-950/30">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Dashboard</p>
            <h1 className="mt-3 text-4xl font-semibold text-slate-100">Welcome back, {user.name}</h1>
            <p className="mt-3 max-w-2xl text-slate-400">
              {isAdmin
                ? 'Manage expenses for every account, review role-based access activity, and explore the summary dashboard.'
                : 'Review your logged expenses, add new records, and keep your spending on track.'}
            </p>
          </div>
        </div>
      </section>

      {loading && <LoadingSpinner />}
      {error && (
        <div className="rounded-3xl border border-rose-500 bg-rose-500/10 p-5 text-slate-100">{error}</div>
      )}

      <div className="grid gap-6">
        <ExpenseSummary expenses={visibleExpenses} />

        <section className="rounded-3xl border border-slate-800 bg-slate-900/90 p-6 shadow-lg shadow-slate-950/20">
          <div className="mb-5 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 className="text-2xl font-semibold text-slate-100">Recent activity</h2>
              <p className="mt-1 text-sm text-slate-400">Your latest expenses are listed below.</p>
            </div>
            <p className="rounded-2xl bg-slate-950 px-4 py-2 text-sm text-slate-300">Showing {visibleExpenses.length} records</p>
          </div>

          <div className="grid gap-4 lg:grid-cols-2">
            {visibleExpenses.slice(0, 6).map((expense) => (
              <div
                key={expense.id}
                className="rounded-3xl border border-slate-800 bg-slate-950/95 p-4 text-slate-100 shadow-inner shadow-slate-950/10"
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm text-slate-400">{expense.category}</p>
                    <h3 className="mt-1 text-lg font-semibold">{expense.description}</h3>
                  </div>
                  <p className="text-xl font-semibold text-cyan-300">${expense.amount.toFixed(2)}</p>
                </div>
                <div className="mt-4 flex flex-wrap gap-3 text-sm text-slate-400">
                  <span>{expense.date}</span>
                  <span className="px-2 py-1 rounded-full bg-slate-950 text-slate-300">{expense.createdBy === user.email ? 'You' : expense.createdBy}</span>
                </div>
              </div>
            ))}
            {!visibleExpenses.length && (
              <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900/70 p-10 text-center text-slate-400">
                No recent expense activity found.
              </div>
            )}
          </div>
        </section>
      </div>
    </main>
  )
}
