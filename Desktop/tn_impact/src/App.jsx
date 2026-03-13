import { useMemo, useState } from 'react'
import { Navigate, Route, Routes, useLocation, useNavigate } from 'react-router-dom'
import Sidebar from './components/Sidebar'
import TopNavbar from './components/TopNavbar'
import { departments, initialBeds, initialPatients, predictionData, usageTrend } from './data/hospitalData'
import BedManagementPage from './pages/BedManagementPage'
import BedStatusMonitoringPage from './pages/BedStatusMonitoringPage'
import DashboardPage from './pages/DashboardPage'
import LoginPage from './pages/LoginPage'
import PatientAdmissionPage from './pages/PatientAdmissionPage'
import PredictionDashboardPage from './pages/PredictionDashboardPage'

function ProtectedLayout({ currentUser, onLogout, children }) {
  return (
    <div className="min-h-screen p-4 lg:p-4">
      <div className="mx-auto grid max-w-[1600px] gap-4 lg:grid-cols-[18rem_1fr]">
        <Sidebar onLogout={onLogout} />
        <main className="min-w-0 rounded-3xl bg-hospital-50/60 p-4 sm:p-6 lg:p-6">
          <TopNavbar currentUser={currentUser} />
          {children}
        </main>
      </div>
    </div>
  )
}

function App() {
  const navigate = useNavigate()
  const location = useLocation()

  const [currentUser, setCurrentUser] = useState(() => {
    const stored = localStorage.getItem('hospital-user')
    return stored ? JSON.parse(stored) : null
  })
  const [beds, setBeds] = useState(initialBeds)
  const [patients, setPatients] = useState(initialPatients)

  const totalBeds = beds.length

  const handleLogin = (user) => {
    setCurrentUser(user)
    localStorage.setItem('hospital-user', JSON.stringify(user))
    navigate('/dashboard')
  }

  const handleLogout = () => {
    setCurrentUser(null)
    localStorage.removeItem('hospital-user')
    navigate('/login')
  }

  const handleAddBed = (department) => {
    const deptPrefix =
      department === 'General Ward' ? 'GW' : department === 'Emergency' ? 'ER' : department.slice(0, 2).toUpperCase()
    const nextId = Math.max(0, ...beds.map((bed) => bed.id)) + 1
    const deptBedsCount = beds.filter((bed) => bed.department === department).length + 1
    const bedNumber = `${deptPrefix}-${100 + deptBedsCount}`

    setBeds((prev) => [
      ...prev,
      { id: nextId, bedNumber, department, status: 'Available' },
    ])
  }

  const handleAdmitPatient = (formData) => {
    const matchingBed = beds.find(
      (bed) => bed.department === formData.department && bed.status === 'Available',
    )

    if (!matchingBed) {
      return {
        success: false,
        message: `No available bed in ${formData.department}. Please add beds or choose another department.`,
      }
    }

    setBeds((prev) =>
      prev.map((bed) =>
        bed.id === matchingBed.id
          ? {
              ...bed,
              status: 'Occupied',
            }
          : bed,
      ),
    )

    const nextPatient = {
      id: Math.max(0, ...patients.map((patient) => patient.id)) + 1,
      name: formData.name,
      age: Number(formData.age),
      disease: formData.disease,
      department: formData.department,
      admissionDate: formData.admissionDate,
      bedNumber: matchingBed.bedNumber,
    }

    setPatients((prev) => [...prev, nextPatient])

    return { success: true, message: 'Patient admitted successfully.', bedNumber: matchingBed.bedNumber }
  }

  const isAuthRoute = location.pathname === '/login' || location.pathname === '/'

  const protectedContent = useMemo(
    () => (
      <ProtectedLayout currentUser={currentUser} onLogout={handleLogout}>
        <Routes>
          <Route path="/dashboard" element={<DashboardPage beds={beds} usageTrend={usageTrend} />} />
          <Route
            path="/beds"
            element={
              <BedManagementPage beds={beds} departments={departments} onAddBed={handleAddBed} />
            }
          />
          <Route
            path="/admission"
            element={
              <PatientAdmissionPage
                departments={departments}
                onAdmitPatient={handleAdmitPatient}
              />
            }
          />
          <Route
            path="/monitoring"
            element={<BedStatusMonitoringPage beds={beds} departments={departments} />}
          />
          <Route
            path="/predictions"
            element={<PredictionDashboardPage predictionData={predictionData} totalBeds={totalBeds} />}
          />
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </ProtectedLayout>
    ),
    [beds, currentUser, totalBeds],
  )

  if (!currentUser && !isAuthRoute) {
    return <Navigate to="/login" replace />
  }

  return (
    <Routes>
      <Route path="/login" element={<LoginPage onLogin={handleLogin} />} />
      <Route path="/" element={<LoginPage onLogin={handleLogin} />} />
      <Route path="*" element={currentUser ? protectedContent : <Navigate to="/login" replace />} />
    </Routes>
  )
}

export default App
