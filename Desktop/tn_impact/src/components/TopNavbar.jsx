import { Bell, CircleUserRound, Search } from 'lucide-react'

export default function TopNavbar({ currentUser }) {
  return (
    <header className="glass-card mb-6 flex flex-col gap-4 rounded-2xl border border-white/70 p-4 shadow-soft md:flex-row md:items-center md:justify-between">
      <div>
        <p className="text-sm font-semibold text-hospital-600">Hospital Operations Center</p>
        <h2 className="text-2xl font-extrabold text-slate-800">Predictive Bed Management</h2>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-3 py-2 text-slate-500">
          <Search className="h-4 w-4" />
          <input
            className="w-44 border-none bg-transparent text-sm outline-none"
            type="text"
            placeholder="Search department"
          />
        </div>

        <button
          type="button"
          className="relative rounded-xl border border-slate-200 bg-white p-2 text-slate-600 transition hover:border-hospital-200 hover:text-hospital-600"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute -right-1 -top-1 h-2.5 w-2.5 rounded-full bg-red-500" />
        </button>

        <div className="flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-sm">
          <CircleUserRound className="h-5 w-5 text-hospital-600" />
          <div>
            <p className="text-sm font-semibold text-slate-800">{currentUser?.name || 'Staff'}</p>
            <p className="text-xs text-slate-500">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  )
}
