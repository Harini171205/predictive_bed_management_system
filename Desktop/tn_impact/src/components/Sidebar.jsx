import { NavLink } from 'react-router-dom'
import {
  Activity,
  Bed,
  ClipboardPlus,
  LayoutDashboard,
  LogOut,
  Stethoscope,
  TrendingUp,
} from 'lucide-react'

const menuItems = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/beds', label: 'Bed Management', icon: Bed },
  { to: '/admission', label: 'Patient Admission', icon: ClipboardPlus },
  { to: '/monitoring', label: 'Bed Monitoring', icon: Activity },
  { to: '/predictions', label: 'Predictions', icon: TrendingUp },
]

export default function Sidebar({ onLogout }) {
  return (
    <aside className="w-full rounded-3xl bg-hospital-700 p-5 text-white shadow-soft lg:h-[calc(100vh-2rem)] lg:w-72">
      <div className="mb-8 flex items-center gap-3">
        <div className="rounded-xl bg-white/20 p-2">
          <Stethoscope className="h-6 w-6" />
        </div>
        <div>
          <p className="text-sm text-blue-100">Predictive System</p>
          <h1 className="text-lg font-bold">Bed Management</h1>
        </div>
      </div>

      <nav className="space-y-2">
        {menuItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                isActive
                  ? 'bg-white text-hospital-700 shadow-md'
                  : 'text-blue-100 hover:bg-white/10 hover:text-white'
              }`
            }
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </NavLink>
        ))}
      </nav>

      <button
        type="button"
        onClick={onLogout}
        className="mt-8 flex w-full items-center justify-center gap-2 rounded-xl border border-white/40 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white hover:text-hospital-700"
      >
        <LogOut className="h-4 w-4" />
        Logout
      </button>
    </aside>
  )
}
