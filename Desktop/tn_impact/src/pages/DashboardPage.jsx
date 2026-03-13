import { Bed, BedDouble, Building2, Siren } from 'lucide-react'
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const cardStyles = [
  { title: 'Total Beds', icon: BedDouble, bg: 'bg-blue-50', iconColor: 'text-blue-600' },
  { title: 'Occupied Beds', icon: Bed, bg: 'bg-red-50', iconColor: 'text-red-600' },
  { title: 'Available Beds', icon: Building2, bg: 'bg-emerald-50', iconColor: 'text-emerald-600' },
  {
    title: 'Emergency Beds Available',
    icon: Siren,
    bg: 'bg-amber-50',
    iconColor: 'text-amber-600',
  },
]

export default function DashboardPage({ beds, usageTrend }) {
  const totalBeds = beds.length
  const occupiedBeds = beds.filter((bed) => bed.status === 'Occupied').length
  const availableBeds = totalBeds - occupiedBeds
  const emergencyAvailable = beds.filter(
    (bed) => bed.department === 'Emergency' && bed.status === 'Available',
  ).length

  const summaryValues = [totalBeds, occupiedBeds, availableBeds, emergencyAvailable]

  const departmentData = ['ICU', 'Emergency', 'General Ward', 'Pediatric'].map((dept) => {
    const deptBeds = beds.filter((bed) => bed.department === dept)
    const available = deptBeds.filter((bed) => bed.status === 'Available').length
    return { department: dept, available }
  })

  return (
    <div className="space-y-6">
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {cardStyles.map((card, index) => {
          const Icon = card.icon
          return (
            <article key={card.title} className="rounded-2xl border border-white bg-white p-5 shadow-soft">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-sm font-medium text-slate-500">{card.title}</p>
                  <p className="mt-3 text-3xl font-extrabold text-slate-800">{summaryValues[index]}</p>
                </div>
                <div className={`rounded-xl p-3 ${card.bg}`}>
                  <Icon className={`h-5 w-5 ${card.iconColor}`} />
                </div>
              </div>
            </article>
          )
        })}
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <section className="rounded-2xl border border-white bg-white p-5 shadow-soft">
          <h3 className="text-lg font-bold text-slate-800">Bed Usage Trends</h3>
          <p className="mb-5 text-sm text-slate-500">Occupied vs available beds over the week</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={usageTrend}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="day" />
                <YAxis />
                <Tooltip />
                <Bar dataKey="occupied" fill="#1677c8" radius={[8, 8, 0, 0]} />
                <Bar dataKey="available" fill="#4ade80" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>

        <section className="rounded-2xl border border-white bg-white p-5 shadow-soft">
          <h3 className="text-lg font-bold text-slate-800">Department-wise Availability</h3>
          <p className="mb-5 text-sm text-slate-500">Current available beds by department</p>
          <div className="h-72">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={departmentData}>
                <CartesianGrid strokeDasharray="3 3" />
                <XAxis dataKey="department" />
                <YAxis allowDecimals={false} />
                <Tooltip />
                <Bar dataKey="available" fill="#0ea5e9" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </section>
      </div>
    </div>
  )
}
