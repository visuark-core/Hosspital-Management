export interface StaffMember {
  id: string
  name: string
  email: string
  role: "nurse" | "technician" | "receptionist" | "administrator" | "security"
  department: string
  shift: "morning" | "afternoon" | "night" | "rotating"
  status: "active" | "on-leave" | "inactive"
  hireDate: string
  phone: string
  emergencyContact: string
  certifications: string[]
}

export interface Doctor {
  id: string
  name: string
  email: string
  specialization: string
  licenseNumber: string
  department: string
  status: "active" | "on-leave" | "inactive"
  availableSlots: string[]
  patientsAssigned: number
  consultationFee: number
  experience: number
  phone: string
}

export interface HospitalResource {
  id: string
  name: string
  type: "bed" | "equipment" | "room" | "vehicle"
  department: string
  status: "available" | "occupied" | "maintenance" | "out-of-order"
  location: string
  lastMaintenance?: string
  nextMaintenance?: string
}

export interface Appointment {
  id: string
  patientName: string
  doctorName: string
  department: string
  date: string
  time: string
  type: "consultation" | "follow-up" | "emergency" | "surgery"
  status: "scheduled" | "in-progress" | "completed" | "cancelled"
  notes?: string
}
