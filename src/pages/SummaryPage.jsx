import ExpenseSummary from '../components/ExpenseSummary'
import LoadingSpinner from '../components/LoadingSpinner'
import { useExpenses } from '../hooks/useExpenses'

export default function SummaryPage() {
  const { expenses, loading, error } = useExpenses()

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <section className="mb-10 rounded-[2rem] border border-slate-800 bg-slate-950/95 p-8 shadow-2xl shadow-slate-950/30">
        <div className="mb-4">
          <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Admin Summary</p>
          <h1 className="mt-3 text-4xl font-semibold text-slate-100">Full expense analytics</h1>
          <p className="mt-2 max-w-2xl text-slate-400">Review all expense records, category breakdowns, monthly insights, and top spending areas.</p>
        </div>
      </section>

      {loading && <LoadingSpinner />}
      {error && (
        <div className="rounded-3xl border border-rose-500 bg-rose-500/10 p-5 text-slate-100">{error}</div>
      )}

      <ExpenseSummary expenses={expenses} />
    </main>
  )
}
