import { NavLink, useNavigate } from 'react-router-dom'
import { FiBarChart2, FiFileText, FiGrid, FiLogOut } from 'react-icons/fi'
import { useAuth } from '../hooks/useAuth'

const navItemClasses = ({ isActive }) =>
  `flex items-center gap-2 rounded-lg px-3 py-2 transition-colors duration-200 ${
    isActive ? 'bg-cyan-500 text-slate-950' : 'text-slate-200 hover:bg-slate-800'
  }`

export default function Header() {
  const { user, logout, isAdmin } = useAuth()
  const navigate = useNavigate()

  function handleLogout() {
    logout()
    navigate('/login')
  }

  return (
    <header className="sticky top-0 z-40 border-b border-slate-800 bg-slate-950/95 backdrop-blur">
      <div className="mx-auto flex max-w-7xl flex-col gap-3 px-4 py-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <NavLink to="/dashboard" className="text-xl font-semibold tracking-tight text-cyan-300">
            Personal Expense Tracker
          </NavLink>
          <p className="text-sm text-slate-400">Logged in as {user?.name} ({user?.role})</p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <NavLink to="/dashboard" className={navItemClasses}>
            <FiGrid />
            Dashboard
          </NavLink>
          <NavLink to="/expenses" className={navItemClasses}>
            <FiFileText />
            Expenses
          </NavLink>
          {isAdmin && (
            <NavLink to="/summary" className={navItemClasses}>
              <FiBarChart2 />
              Summary
            </NavLink>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="flex items-center gap-2 rounded-lg bg-slate-800 px-3 py-2 text-slate-200 transition hover:bg-slate-700"
          >
            <FiLogOut />
            Logout
          </button>
        </div>
      </div>
    </header>
  )
}
