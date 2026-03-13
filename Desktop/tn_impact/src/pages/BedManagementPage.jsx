import { useMemo, useState } from 'react'
import { PlusCircle } from 'lucide-react'

export default function BedManagementPage({ beds, departments, onAddBed }) {
  const [filterDept, setFilterDept] = useState('All')

  const filteredBeds = useMemo(() => {
    if (filterDept === 'All') return beds
    return beds.filter((bed) => bed.department === filterDept)
  }, [beds, filterDept])

  const handleAddBed = () => {
    const department = window.prompt(
      `Enter department (${departments.join(', ')}):`,
      departments[0],
    )

    if (!department || !departments.includes(department)) {
      return
    }

    onAddBed(department)
  }

  return (
    <section className="rounded-2xl border border-white bg-white p-5 shadow-soft">
      <div className="mb-4 flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-800">Bed Management</h3>
          <p className="text-sm text-slate-500">Track and update all hospital bed records.</p>
        </div>

        <div className="flex flex-col gap-2 sm:flex-row">
          <select
            value={filterDept}
            onChange={(event) => setFilterDept(event.target.value)}
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm outline-none focus:border-hospital-500"
          >
            <option value="All">All Departments</option>
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>

          <button
            type="button"
            onClick={handleAddBed}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-hospital-600 px-4 py-2 text-sm font-semibold text-white transition hover:bg-hospital-700"
          >
            <PlusCircle className="h-4 w-4" />
            Add New Bed
          </button>
        </div>
      </div>

      <div className="overflow-x-auto">
        <table className="min-w-full text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-slate-500">
              <th className="px-3 py-3 font-semibold">Bed Number</th>
              <th className="px-3 py-3 font-semibold">Department</th>
              <th className="px-3 py-3 font-semibold">Status</th>
            </tr>
          </thead>
          <tbody>
            {filteredBeds.map((bed) => (
              <tr key={bed.id} className="border-b border-slate-100">
                <td className="px-3 py-3 font-semibold text-slate-700">{bed.bedNumber}</td>
                <td className="px-3 py-3 text-slate-600">{bed.department}</td>
                <td className="px-3 py-3">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-bold ${
                      bed.status === 'Available'
                        ? 'bg-emerald-100 text-emerald-700'
                        : 'bg-rose-100 text-rose-700'
                    }`}
                  >
                    {bed.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}
