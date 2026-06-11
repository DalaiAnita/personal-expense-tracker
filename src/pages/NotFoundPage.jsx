import { Link } from 'react-router-dom'

export default function NotFoundPage() {
  return (
    <main className="mx-auto flex min-h-screen max-w-5xl items-center justify-center px-4 py-10 sm:px-6 lg:px-8">
      <div className="w-full rounded-[2rem] border border-slate-700 bg-slate-950/95 p-10 text-center shadow-2xl shadow-slate-950/40">
        <h1 className="text-5xl font-semibold text-cyan-300">404</h1>
        <p className="mt-4 text-slate-300">Page not found. Check the URL or return to a safe page.</p>
        <Link
          to="/dashboard"
          className="mt-8 inline-flex rounded-2xl bg-cyan-500 px-6 py-3 text-sm font-semibold text-slate-950 transition hover:bg-cyan-400"
        >
          Go to dashboard
        </Link>
      </div>
    </main>
  )
}
