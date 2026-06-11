import { createContext, useEffect, useState } from 'react'
import * as authService from '../services/authService'

export const AuthContext = createContext(null)

const storedAuth = typeof window !== 'undefined' ? JSON.parse(localStorage.getItem('pet_auth')) : null

export function AuthProvider({ children }) {
  const [user, setUser] = useState(storedAuth)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)

  useEffect(() => {
    if (user) {
      localStorage.setItem('pet_auth', JSON.stringify(user))
    } else {
      localStorage.removeItem('pet_auth')
    }
  }, [user])

  async function login(email, password) {
    setLoading(true)
    setError(null)

    try {
      const authenticated = await authService.login(email, password)
      setUser(authenticated)
      return authenticated
    } catch (err) {
      const message = err?.message || 'Unable to login. Please check your credentials.'
      setError(message)
      throw new Error(message)
    } finally {
      setLoading(false)
    }
  }

  function logout() {
    setUser(null)
    setError(null)
  }

  const value = {
    user,
    login,
    logout,
    loading,
    error,
    isAuthenticated: Boolean(user),
    isAdmin: user?.role === 'admin',
  }

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>
}
