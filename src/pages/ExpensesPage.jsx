import { useState } from 'react'
import { useAuth } from '../hooks/useAuth'
import { useExpenses } from '../hooks/useExpenses'
import CategoryFilter from '../components/CategoryFilter'
import DateFilter from '../components/DateFilter'
import ExpenseForm from '../components/ExpenseForm'
import ExpenseList from '../components/ExpenseList'
import LoadingSpinner from '../components/LoadingSpinner'

export default function ExpensesPage() {
  const { user, isAdmin } = useAuth()
  const {
    filteredExpenses,
    loading,
    actionLoading,
    error,
    filters,
    setFilters,
    createExpense,
    editExpense,
    removeExpense,
    resetFilters,
  } = useExpenses()
  const [activeExpense, setActiveExpense] = useState(null)
  const [successMessage, setSuccessMessage] = useState('')

  async function handleSubmit(expenseData) {
    try {
      if (activeExpense) {
        await editExpense(activeExpense.id, expenseData)
        setSuccessMessage('Expense updated successfully.')
      } else {
        await createExpense({ ...expenseData, createdBy: user.email })
        setSuccessMessage('Expense added successfully.')
      }
      setActiveExpense(null)
      setTimeout(() => setSuccessMessage(''), 3000)
    } catch (err) {
      // error state handled by hook
    }
  }

  function handleEdit(expense) {
    setActiveExpense(expense)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  async function handleDelete(expense) {
    if (window.confirm('Delete this expense permanently?')) {
      await removeExpense(expense.id)
      setSuccessMessage('Expense deleted successfully.')
      setTimeout(() => setSuccessMessage(''), 3000)
    }
  }

  return (
    <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="grid gap-6 xl:grid-cols-[1.4fr_0.7fr]">
        <section className="space-y-6">
          <div className="rounded-[2rem] border border-slate-800 bg-slate-950/95 p-8 shadow-2xl shadow-slate-950/30">
            <div className="mb-4">
              <p className="text-sm uppercase tracking-[0.35em] text-cyan-300">Expenses</p>
              <h1 className="mt-3 text-3xl font-semibold text-slate-100">Manage your spending</h1>
              <p className="mt-2 text-slate-400">Add new expenses, edit existing entries, and use filters to find transactions quickly.</p>
            </div>

            <ExpenseForm
              initialData={activeExpense}
              onSubmit={handleSubmit}
              onCancel={() => setActiveExpense(null)}
              submitLabel={activeExpense ? 'Update expense' : 'Add expense'}
            />
          </div>

          {successMessage && (
            <div className="rounded-3xl border border-emerald-500 bg-emerald-500/10 p-4 text-emerald-200">
              {successMessage}
            </div>
          )}

          {loading && <LoadingSpinner />}
          {error && (
            <div className="rounded-3xl border border-rose-500 bg-rose-500/10 p-4 text-rose-200">{error}</div>
          )}

          <div className="rounded-[2rem] border border-slate-800 bg-slate-950/95 p-6 shadow-2xl shadow-slate-950/30">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h2 className="text-2xl font-semibold text-slate-100">Expense list</h2>
                <p className="mt-1 text-slate-400">Filtered results from the mock database.</p>
              </div>
              <span className="rounded-2xl bg-slate-900 px-4 py-2 text-sm text-slate-300">Total {filteredExpenses.length}</span>
            </div>
            <ExpenseList
              expenses={filteredExpenses}
              onEdit={handleEdit}
              onDelete={handleDelete}
              currentUser={user}
              isAdmin={isAdmin}
            />
          </div>
        </section>

        <aside className="space-y-6">
          <CategoryFilter
            selectedCategory={filters.category}
            onCategoryChange={(category) => setFilters((prev) => ({ ...prev, category }))}
            onReset={resetFilters}
          />
          <DateFilter filters={filters} onFilterChange={setFilters} onReset={resetFilters} />
        </aside>
      </div>
    </main>
  )
}
