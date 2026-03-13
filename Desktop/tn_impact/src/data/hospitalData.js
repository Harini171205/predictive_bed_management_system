export const departments = ['ICU', 'Emergency', 'General Ward', 'Pediatric']

export const initialBeds = [
  { id: 1, bedNumber: 'ICU-101', department: 'ICU', status: 'Occupied' },
  { id: 2, bedNumber: 'ICU-102', department: 'ICU', status: 'Occupied' },
  { id: 3, bedNumber: 'ICU-103', department: 'ICU', status: 'Available' },
  { id: 4, bedNumber: 'ER-201', department: 'Emergency', status: 'Occupied' },
  { id: 5, bedNumber: 'ER-202', department: 'Emergency', status: 'Available' },
  { id: 6, bedNumber: 'ER-203', department: 'Emergency', status: 'Available' },
  { id: 7, bedNumber: 'GW-301', department: 'General Ward', status: 'Occupied' },
  { id: 8, bedNumber: 'GW-302', department: 'General Ward', status: 'Occupied' },
  { id: 9, bedNumber: 'GW-303', department: 'General Ward', status: 'Available' },
  { id: 10, bedNumber: 'GW-304', department: 'General Ward', status: 'Available' },
  { id: 11, bedNumber: 'GW-305', department: 'General Ward', status: 'Occupied' },
  { id: 12, bedNumber: 'PD-401', department: 'Pediatric', status: 'Occupied' },
  { id: 13, bedNumber: 'PD-402', department: 'Pediatric', status: 'Available' },
  { id: 14, bedNumber: 'PD-403', department: 'Pediatric', status: 'Available' },
  { id: 15, bedNumber: 'PD-404', department: 'Pediatric', status: 'Occupied' },
  { id: 16, bedNumber: 'ER-204', department: 'Emergency', status: 'Occupied' },
]

export const initialPatients = [
  {
    id: 1,
    name: 'Sophia Clark',
    age: 56,
    disease: 'Pneumonia',
    department: 'ICU',
    admissionDate: '2026-03-10',
    bedNumber: 'ICU-101',
  },
  {
    id: 2,
    name: 'Michael Adams',
    age: 34,
    disease: 'Fracture',
    department: 'General Ward',
    admissionDate: '2026-03-11',
    bedNumber: 'GW-301',
  },
]

export const usageTrend = [
  { day: 'Mon', occupied: 10, available: 6 },
  { day: 'Tue', occupied: 11, available: 5 },
  { day: 'Wed', occupied: 12, available: 4 },
  { day: 'Thu', occupied: 10, available: 6 },
  { day: 'Fri', occupied: 13, available: 3 },
  { day: 'Sat', occupied: 12, available: 4 },
  { day: 'Sun', occupied: 11, available: 5 },
]

export const predictionData = [
  { day: 'Day 1', inflow: 8, expectedOccupancy: 13 },
  { day: 'Day 2', inflow: 11, expectedOccupancy: 14 },
  { day: 'Day 3', inflow: 12, expectedOccupancy: 15 },
  { day: 'Day 4', inflow: 14, expectedOccupancy: 16 },
  { day: 'Day 5', inflow: 15, expectedOccupancy: 17 },
  { day: 'Day 6', inflow: 13, expectedOccupancy: 16 },
]
