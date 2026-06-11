import { useAuth } from './hooks/useAuth'
import Header from './components/Header'
import AppRoutes from './routes/AppRoutes'

function App() {
  const { isAuthenticated } = useAuth()

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100">
      {isAuthenticated && <Header />}
      <AppRoutes />
    </div>
  )
}

export default App
