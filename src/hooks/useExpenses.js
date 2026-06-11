import { useEffect, useMemo, useState } from 'react'
import * as expenseService from '../services/expenseService'

const initialFilters = {
  category: 'All',
  fromDate: '',
  toDate: '',
}

export function useExpenses() {
  const [expenses, setExpenses] = useState([])
  const [loading, setLoading] = useState(false)
  const [actionLoading, setActionLoading] = useState(false)
  const [error, setError] = useState(null)
  const [filters, setFilters] = useState(initialFilters)

  useEffect(() => {
    fetchExpenses()
  }, [])

  async function fetchExpenses() {
    setLoading(true)
    setError(null)

    try {
      const data = await expenseService.fetchExpenses()
      setExpenses(data)
    } catch (err) {
      setError('Unable to load expenses. Please try again later.')
    } finally {
      setLoading(false)
    }
  }

  async function createExpense(expense) {
    setActionLoading(true)
    setError(null)

    try {
      const created = await expenseService.addExpense(expense)
      setExpenses((current) => [created, ...current])
      return created
    } catch (err) {
      setError('Failed to save the expense. Please try again.')
      throw err
    } finally {
      setActionLoading(false)
    }
  }

  async function editExpense(expenseId, updates) {
    setActionLoading(true)
    setError(null)

    try {
      const updated = await expenseService.updateExpense(expenseId, updates)
      setExpenses((current) => current.map((item) => (item.id === expenseId ? updated : item)))
      return updated
    } catch (err) {
      setError('Failed to update the expense. Please try again.')
      throw err
    } finally {
      setActionLoading(false)
    }
  }

  async function removeExpense(expenseId) {
    setActionLoading(true)
    setError(null)

    try {
      await expenseService.deleteExpense(expenseId)
      setExpenses((current) => current.filter((item) => item.id !== expenseId))
    } catch (err) {
      setError('Failed to delete the expense. Please try again.')
      throw err
    } finally {
      setActionLoading(false)
    }
  }

  function resetFilters() {
    setFilters(initialFilters)
  }

  const filteredExpenses = useMemo(() => {
    return expenses.filter((expense) => {
      const matchesCategory = filters.category === 'All' || expense.category === filters.category
      const fromDateMatch = !filters.fromDate || expense.date >= filters.fromDate
      const toDateMatch = !filters.toDate || expense.date <= filters.toDate
      return matchesCategory && fromDateMatch && toDateMatch
    })
  }, [expenses, filters])

  return {
    expenses,
    filteredExpenses,
    loading,
    actionLoading,
    error,
    filters,
    setFilters,
    createExpense,
    editExpense,
    removeExpense,
    fetchExpenses,
    resetFilters,
  }
}
