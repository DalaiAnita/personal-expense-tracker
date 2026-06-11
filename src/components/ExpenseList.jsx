import ExpenseItem from './ExpenseItem'

export default function ExpenseList({ expenses, onEdit, onDelete, currentUser, isAdmin }) {
  if (!expenses.length) {
    return (
      <div className="rounded-3xl border border-dashed border-slate-700 bg-slate-900/70 p-10 text-center text-slate-400">
        <p className="text-lg font-semibold text-slate-100">No expenses found</p>
        <p className="mt-2 text-sm">Try a different filter or add a new expense.</p>
      </div>
    )
  }

  return (
    <div className="grid gap-4 lg:grid-cols-2">
      {expenses.map((expense) => (
        <ExpenseItem
          key={expense.id}
          expense={expense}
          onEdit={onEdit}
          onDelete={onDelete}
          currentUser={currentUser}
          isAdmin={isAdmin}
        />
      ))}
    </div>
  )
}
