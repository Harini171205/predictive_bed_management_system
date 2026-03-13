import { useState } from 'react'

const initialForm = {
  name: '',
  age: '',
  disease: '',
  department: 'ICU',
  admissionDate: '',
}

export default function PatientAdmissionPage({ departments, onAdmitPatient }) {
  const [formData, setFormData] = useState(initialForm)
  const [message, setMessage] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const result = onAdmitPatient(formData)

    if (!result.success) {
      setMessage(result.message)
      return
    }

    setMessage(`Assigned to ${result.bedNumber} successfully.`)
    setFormData({ ...initialForm, department: formData.department })
  }

  return (
    <section className="rounded-2xl border border-white bg-white p-5 shadow-soft">
      <h3 className="text-xl font-bold text-slate-800">Patient Admission</h3>
      <p className="mb-6 text-sm text-slate-500">Enter patient details and auto-assign an available bed.</p>

      <form className="grid gap-4 md:grid-cols-2" onSubmit={handleSubmit}>
        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Patient Name</label>
          <input
            required
            type="text"
            value={formData.name}
            onChange={(event) => setFormData((prev) => ({ ...prev, name: event.target.value }))}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-hospital-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Age</label>
          <input
            required
            min="1"
            type="number"
            value={formData.age}
            onChange={(event) => setFormData((prev) => ({ ...prev, age: event.target.value }))}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-hospital-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Disease</label>
          <input
            required
            type="text"
            value={formData.disease}
            onChange={(event) => setFormData((prev) => ({ ...prev, disease: event.target.value }))}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-hospital-500"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm font-semibold text-slate-700">Department</label>
          <select
            value={formData.department}
            onChange={(event) => setFormData((prev) => ({ ...prev, department: event.target.value }))}
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-hospital-500"
          >
            {departments.map((department) => (
              <option key={department} value={department}>
                {department}
              </option>
            ))}
          </select>
        </div>

        <div className="md:col-span-2">
          <label className="mb-2 block text-sm font-semibold text-slate-700">Admission Date</label>
          <input
            required
            type="date"
            value={formData.admissionDate}
            onChange={(event) =>
              setFormData((prev) => ({ ...prev, admissionDate: event.target.value }))
            }
            className="w-full rounded-xl border border-slate-300 px-4 py-2.5 outline-none focus:border-hospital-500"
          />
        </div>

        <div className="md:col-span-2">
          <button
            type="submit"
            className="w-full rounded-xl bg-hospital-600 px-4 py-3 text-sm font-bold text-white transition hover:bg-hospital-700"
          >
            Automatically Assign Available Bed
          </button>
        </div>
      </form>

      {message && (
        <p className="mt-4 rounded-xl bg-slate-100 px-4 py-3 text-sm font-semibold text-slate-700">
          {message}
        </p>
      )}
    </section>
  )
}
