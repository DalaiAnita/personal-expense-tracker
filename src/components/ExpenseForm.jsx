import { useEffect, useState } from 'react'
import { categories } from '../services/expenseService'

const emptyForm = {
  date: '',
  category: 'Food',
  amount: '',
  description: '',
}

export default function ExpenseForm({ initialData = null, onSubmit, onCancel, submitLabel }) {
  const [form, setForm] = useState(emptyForm)

  useEffect(() => {
    if (initialData) {
      setForm({
        date: initialData.date,
        category: initialData.category,
        amount: String(initialData.amount),
        description: initialData.description,
      })
    } else {
      setForm(emptyForm)
    }
  }, [initialData])

  function handleChange(event) {
    const { name, value } = event.target
    setForm((current) => ({ ...current, [name]: value }))
  }

  function handleSubmit(event) {
    event.preventDefault()
    if (!form.date || !form.amount || !form.description) {
      return
    }

    onSubmit({
      ...form,
      amount: Number(form.amount),
    })
  }

  return (
    <form onSubmit={handleSubmit} className="rounded-3xl border border-slate-800 bg-slate-900/90 p-5 shadow-xl shadow-slate-950/30">
      <div className="mb-4 flex flex-col gap-4 sm:flex-row sm:items-end">
        <label className="flex-1 min-w-0">
          <span className="mb-2 block text-sm font-semibold text-slate-300">Date</span>
          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-500"
          />
        </label>
        <label className="flex-1 min-w-0">
          <span className="mb-2 block text-sm font-semibold text-slate-300">Category</span>
          <select
            name="category"
            value={form.category}
            onChange={handleChange}
            className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-500"
          >
            {categories.map((item) => (
              <option key={item} value={item}>
                {item}
              </option>
            ))}
          </select>
        </label>
      </div>

      <label className="mb-4 block">
        <span className="mb-2 block text-sm font-semibold text-slate-300">Amount</span>
        <input
          type="number"
          name="amount"
          value={form.amount}
          onChange={handleChange}
          min="0"
          step="0.01"
          placeholder="Enter expense amount"
          className="w-full rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-500"
        />
      </label>

      <label className="mb-4 block">
        <span className="mb-2 block text-sm font-semibold text-slate-300">Description</span>
        <textarea
          name="description"
          rows="3"
          value={form.description}
          onChange={handleChange}
          placeholder="Add a short description"
          className="w-full resize-none rounded-2xl border border-slate-800 bg-slate-950 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-500"
        />
      </label>

      <div className="flex flex-wrap gap-3">
        <button type="submit" className="rounded-2xl bg-cyan-500 px-5 py-3 font-semibold text-slate-950 transition hover:bg-cyan-400">
          {submitLabel || 'Save Expense'}
        </button>
        {onCancel && (
          <button
            type="button"
            onClick={onCancel}
            className="rounded-2xl border border-slate-700 px-5 py-3 text-slate-200 transition hover:border-cyan-500"
          >
            Cancel
          </button>
        )}
      </div>
    </form>
  )
}
