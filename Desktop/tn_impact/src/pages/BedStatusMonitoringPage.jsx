import { Building2, Siren, Stethoscope, UserRound } from 'lucide-react'

const iconMap = {
  ICU: Stethoscope,
  Emergency: Siren,
  'General Ward': Building2,
  Pediatric: UserRound,
}

const getStatusStyle = (ratio) => {
  if (ratio >= 1) {
    return { label: 'Full', color: 'text-red-600', pill: 'bg-red-100 text-red-700' }
  }

  if (ratio >= 0.8) {
    return { label: 'Nearly Full', color: 'text-amber-600', pill: 'bg-amber-100 text-amber-700' }
  }

  return { label: 'Available', color: 'text-emerald-600', pill: 'bg-emerald-100 text-emerald-700' }
}

export default function BedStatusMonitoringPage({ beds, departments }) {
  return (
    <section>
      <h3 className="text-xl font-bold text-slate-800">Bed Status Monitoring</h3>
      <p className="mb-6 text-sm text-slate-500">Live department-level occupancy and availability status.</p>

      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        {departments.map((department) => {
          const Icon = iconMap[department]
          const deptBeds = beds.filter((bed) => bed.department === department)
          const occupied = deptBeds.filter((bed) => bed.status === 'Occupied').length
          const available = deptBeds.length - occupied
          const ratio = deptBeds.length ? occupied / deptBeds.length : 0
          const status = getStatusStyle(ratio)

          return (
            <article key={department} className="rounded-2xl border border-white bg-white p-5 shadow-soft">
              <div className="mb-4 flex items-center justify-between">
                <h4 className="text-lg font-bold text-slate-800">{department}</h4>
                <Icon className={`h-5 w-5 ${status.color}`} />
              </div>
              <div className="space-y-2 text-sm text-slate-600">
                <p>Total Beds: {deptBeds.length}</p>
                <p>Occupied Beds: {occupied}</p>
                <p>Available Beds: {available}</p>
              </div>
              <span className={`mt-4 inline-flex rounded-full px-3 py-1 text-xs font-bold ${status.pill}`}>
                {status.label}
              </span>
            </article>
          )
        })}
      </div>
    </section>
  )
}
