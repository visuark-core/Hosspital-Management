export interface Patient {
  id: string
  name: string
  age: number
  gender: "male" | "female" | "other"
  phone: string
  email: string
  address: string
  emergencyContact: {
    name: string
    phone: string
    relationship: string
  }
  medicalHistory: MedicalRecord[]
  allergies: string[]
  currentMedications: Prescription[]
  bloodType: string
  insuranceInfo: {
    provider: string
    policyNumber: string
    groupNumber: string
  }
}

export interface MedicalRecord {
  id: string
  patientId: string
  date: string
  doctorId: string
  doctorName: string
  type: "consultation" | "diagnosis" | "treatment" | "follow-up" | "emergency"
  chiefComplaint: string
  symptoms: string[]
  diagnosis: string
  treatment: string
  prescriptions: Prescription[]
  notes: string
  vitals: {
    bloodPressure: string
    heartRate: number
    temperature: number
    weight: number
    height: number
  }
  followUpRequired: boolean
  followUpDate?: string
}

export interface Prescription {
  id: string
  patientId: string
  doctorId: string
  medication: string
  dosage: string
  frequency: string
  duration: string
  instructions: string
  dateIssued: string
  refillsRemaining: number
  status: "active" | "completed" | "discontinued"
}

export interface Appointment {
  id: string
  patientId: string
  patientName: string
  doctorId: string
  date: string
  time: string
  duration: number
  type: "consultation" | "follow-up" | "emergency" | "routine-checkup"
  status: "scheduled" | "in-progress" | "completed" | "cancelled" | "no-show"
  reason: string
  notes?: string
  priority: "low" | "medium" | "high" | "urgent"
}

export interface Consultation {
  id: string
  appointmentId: string
  patientId: string
  doctorId: string
  date: string
  startTime: string
  endTime?: string
  status: "waiting" | "in-progress" | "completed"
  chiefComplaint: string
  presentIllness: string
  vitals: {
    bloodPressure: string
    heartRate: number
    temperature: number
    respiratoryRate: number
    oxygenSaturation: number
    weight: number
  }
  examination: string
  diagnosis: string
  treatment: string
  prescriptions: Prescription[]
  followUpInstructions: string
  followUpDate?: string
}
