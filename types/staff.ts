export interface Patient {
  id: string
  firstName: string
  lastName: string
  email: string
  phone: string
  dateOfBirth: string
  gender: "male" | "female" | "other"
  address: string
  city: string
  state: string
  zipCode: string
  emergencyContact: {
    name: string
    relationship: string
    phone: string
  }
  insurance: {
    provider: string
    policyNumber: string
    groupNumber?: string
  }
  medicalHistory: string[]
  allergies: string[]
  medications: string[]
  status: "active" | "inactive" | "pending"
  registrationDate: string
  lastVisit?: string
}

export interface PatientAppointment {
  id: string
  patientId: string
  patientName: string
  doctorId: string
  doctorName: string
  department: string
  date: string
  time: string
  type: "consultation" | "follow-up" | "emergency" | "surgery" | "checkup"
  status: "scheduled" | "confirmed" | "in-progress" | "completed" | "cancelled" | "no-show"
  notes?: string
  symptoms?: string
  priority: "low" | "medium" | "high" | "urgent"
}

export interface BillingRecord {
  id: string
  patientId: string
  patientName: string
  appointmentId?: string
  services: {
    name: string
    code: string
    amount: number
  }[]
  totalAmount: number
  insuranceCovered: number
  patientOwes: number
  status: "pending" | "paid" | "overdue" | "insurance-processing"
  dateCreated: string
  dueDate: string
  paymentMethod?: string
}

export interface DailyTask {
  id: string
  title: string
  description: string
  type: "patient-care" | "administrative" | "maintenance" | "follow-up"
  priority: "low" | "medium" | "high" | "urgent"
  status: "pending" | "in-progress" | "completed"
  assignedTo: string
  dueDate: string
  createdDate: string
}
