import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'

export default function LoginPage() {
  const { login, user, loading, error } = useAuth()
  const navigate = useNavigate()
  const [credentials, setCredentials] = useState({ email: '', password: '' })
  const [localError, setLocalError] = useState('')

  useEffect(() => {
    if (user) {
      navigate('/dashboard', { replace: true })
    }
  }, [user, navigate])

  function handleChange(event) {
    const { name, value } = event.target
    setCredentials((current) => ({ ...current, [name]: value }))
  }

  async function handleSubmit(event) {
    event.preventDefault()
    setLocalError('')

    try {
      await login(credentials.email, credentials.password)
      navigate('/dashboard', { replace: true })
    } catch (err) {
      setLocalError(err.message)
    }
  }

  return (
    <main className="mx-auto flex min-h-screen max-w-5xl items-center px-4 py-10 sm:px-6 lg:px-8">
      <section className="w-full rounded-[2rem] border border-slate-800 bg-slate-950/95 p-8 shadow-2xl shadow-slate-950/40 sm:p-10">
        <div className="mb-8 space-y-3 text-center">
          <h1 className="text-4xl font-semibold text-cyan-300">Welcome back</h1>
          <p className="text-slate-400">Login to manage your personal expenses and view role-based analytics.</p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-300">Email</span>
            <input
              type="email"
              name="email"
              value={credentials.email}
              onChange={handleChange}
              placeholder="admin@example.com"
              required
              className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-500"
            />
          </label>
          <label className="block">
            <span className="mb-2 block text-sm font-semibold text-slate-300">Password</span>
            <input
              type="password"
              name="password"
              value={credentials.password}
              onChange={handleChange}
              placeholder="••••••••"
              required
              className="w-full rounded-2xl border border-slate-800 bg-slate-900 px-4 py-3 text-slate-100 outline-none transition focus:border-cyan-500"
            />
          </label>

          {(localError || error) && (
            <div className="rounded-2xl border border-rose-500 bg-rose-500/10 px-4 py-3 text-sm text-rose-200">
              {localError || error}
            </div>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-2xl bg-cyan-500 px-5 py-3 text-lg font-semibold text-slate-950 transition hover:bg-cyan-400 disabled:cursor-not-allowed disabled:opacity-70"
          >
            {loading ? 'Signing in...' : 'Sign in'}
          </button>
        </form>

        <div className="mt-8 rounded-3xl border border-slate-800 bg-slate-900/80 p-5 text-sm text-slate-300">
          <p className="mb-3 font-semibold text-slate-100">Sample users</p>
          <div className="grid gap-3 sm:grid-cols-2">
            <div className="rounded-2xl bg-slate-950/75 p-4">
              <p className="font-medium text-cyan-300">Admin</p>
              <p>admin@example.com</p>
              <p>admin123</p>
            </div>
            <div className="rounded-2xl bg-slate-950/75 p-4">
              <p className="font-medium text-cyan-300">User</p>
              <p>user@example.com</p>
              <p>user123</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
