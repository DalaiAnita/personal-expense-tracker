import axios from 'axios'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000'
const api = axios.create({ baseURL: API_URL, timeout: 6000 })

export const categories = [
  'Food',
  'Transport',
  'Shopping',
  'Bills',
  'Entertainment',
  'Health',
  'Education',
  'Other',
]

export async function fetchExpenses() {
  const response = await api.get('/expenses?_sort=date&_order=desc')
  return response.data
}

export async function addExpense(expense) {
  const response = await api.post('/expenses', expense)
  return response.data
}

export async function updateExpense(expenseId, updates) {
  const response = await api.patch(`/expenses/${expenseId}`, updates)
  return response.data
}

export async function deleteExpense(expenseId) {
  const response = await api.delete(`/expenses/${expenseId}`)
  return response.data
}
