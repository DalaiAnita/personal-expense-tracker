export default function ExpenseItem({ expense, onEdit, onDelete, currentUser, isAdmin }) {
  const canEdit = isAdmin || expense.createdBy === currentUser.email
  const canDelete = isAdmin || expense.createdBy === currentUser.email
  const isOwner = expense.createdBy === currentUser.email

  return (
    <article className="rounded-3xl border border-slate-800 bg-slate-900/80 p-4 text-slate-100 shadow-lg shadow-slate-950/20 sm:p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-3">
        <div>
          <p className="text-xs uppercase tracking-[0.3em] text-cyan-300">{expense.category}</p>
          <h3 className="text-lg font-semibold">{expense.description}</h3>
        </div>
        <div className="rounded-2xl bg-slate-950 px-4 py-2 text-right text-slate-100 shadow-inner shadow-slate-950/30">
          <p className="text-sm text-slate-400">Amount</p>
          <p className="text-xl font-semibold text-cyan-300">${expense.amount.toFixed(2)}</p>
        </div>
      </div>

      <div className="grid gap-3 text-sm text-slate-400 sm:grid-cols-3">
        <p>
          <span className="block text-slate-200">Date</span>
          {expense.date}
        </p>
        <p>
          <span className="block text-slate-200">Created by</span>
          {isOwner ? 'You' : expense.createdBy}
        </p>
        <p>
          <span className="block text-slate-200">Role</span>
          {expense.createdBy === 'admin@example.com' ? 'admin' : 'user'}
        </p>
      </div>

      <div className="mt-4 flex flex-wrap gap-2">
        <button
          type="button"
          onClick={() => onEdit(expense)}
          disabled={!canEdit}
          className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${
            canEdit ? 'bg-slate-800 text-slate-100 hover:bg-slate-700' : 'cursor-not-allowed bg-slate-800/50 text-slate-500'
          }`}
        >
          Edit
        </button>
        <button
          type="button"
          onClick={() => onDelete(expense)}
          disabled={!canDelete}
          className={`rounded-2xl px-4 py-2 text-sm font-semibold transition ${
            canDelete ? 'bg-rose-500 text-white hover:bg-rose-400' : 'cursor-not-allowed bg-slate-800/50 text-slate-500'
          }`}
        >
          Delete
        </button>
      </div>
    </article>
  )
}
