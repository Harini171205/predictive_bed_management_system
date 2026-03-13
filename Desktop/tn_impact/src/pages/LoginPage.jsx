import { useState } from 'react'
import { HeartPulse, ShieldCheck, UserRoundCheck } from 'lucide-react'

const demoCredentials = [
  { email: 'systemmanager@gmail.com', password: 'manager' },
]

export default function LoginPage({ onLogin }) {
  const [formData, setFormData] = useState({ email: '', password: '' })
  const [error, setError] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const credential = demoCredentials.find(
      (item) => item.email === formData.email && item.password === formData.password,
    )

    if (!credential) {
      setError('Invalid login details. Please use demo credentials shown below.')
      return
    }

    onLogin({
      email: credential.email,
      name: 'System Manager',
    })
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 p-4">
      <div className="absolute -left-16 -top-16 h-72 w-72 rounded-full bg-hospital-200 blur-3xl" />
      <div className="absolute -bottom-20 -right-24 h-80 w-80 rounded-full bg-blue-200 blur-3xl" />

      <div className="relative grid w-full max-w-6xl overflow-hidden rounded-3xl border border-white bg-white shadow-soft lg:grid-cols-2">
        <section className="hidden flex-col justify-between bg-gradient-to-br from-hospital-700 via-hospital-600 to-cyan-500 p-10 text-white lg:flex">
          <div>
            <div className="mb-6 inline-flex rounded-xl bg-white/20 p-3">
              <HeartPulse className="h-8 w-8" />
            </div>
            <h1 className="text-4xl font-extrabold leading-tight">
              Predictive Hospital Bed Management
            </h1>
            <p className="mt-5 text-blue-50">
              Centralized view of occupancy, admissions, and future demand to keep critical
              beds available.
            </p>
          </div>

          <div className="space-y-3 rounded-2xl border border-white/30 bg-white/10 p-5">
            <p className="flex items-center gap-2 text-sm font-semibold">
              <ShieldCheck className="h-4 w-4" /> Secure role-based access
            </p>
            <p className="flex items-center gap-2 text-sm font-semibold">
              <UserRoundCheck className="h-4 w-4" /> Built for administrators and staff
            </p>
          </div>
        </section>

        <section className="p-6 sm:p-10">
          <h2 className="text-2xl font-extrabold text-slate-800">Welcome Back</h2>
          <p className="mt-2 text-sm text-slate-500">Sign in to continue to the operations dashboard.</p>

          <form onSubmit={handleSubmit} className="mt-8 space-y-4">
            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="email">
                Email
              </label>
              <input
                id="email"
                type="email"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-hospital-500"
                placeholder="Enter your email"
                value={formData.email}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, email: event.target.value.trim() }))
                }
              />
            </div>

            <div>
              <label className="mb-2 block text-sm font-semibold text-slate-700" htmlFor="password">
                Password
              </label>
              <input
                id="password"
                type="password"
                required
                className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none transition focus:border-hospital-500"
                placeholder="Enter your password"
                value={formData.password}
                onChange={(event) =>
                  setFormData((prev) => ({ ...prev, password: event.target.value }))
                }
              />
            </div>

            {error && <p className="text-sm font-medium text-red-600">{error}</p>}

            <button
              type="submit"
              className="w-full rounded-xl bg-hospital-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-hospital-700"
            >
              Login
            </button>
          </form>

          <div className="mt-8 rounded-2xl border border-hospital-100 bg-hospital-50 p-4 text-sm text-slate-700">
            <p className="mb-3 text-xs font-bold uppercase tracking-wide text-hospital-700">
              Demo Credentials
            </p>
            <p className="font-semibold">systemmanager@gmail.com / password: manager</p>
          </div>
        </section>
      </div>
    </div>
  )
}
