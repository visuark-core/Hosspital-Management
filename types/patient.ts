export interface Patient {
  id: string
  name: string
  email: string
  phone: string
  dateOfBirth: string
  gender: "male" | "female" | "other"
  address: string
  emergencyContact: {
    name: string
    phone: string
    relationship: string
  }
  insurance: {
    provider: string
    policyNumber: string
    groupNumber: string
  }
  medicalHistory: string[]
  allergies: string[]
  currentMedications: string[]
  familyMembers: FamilyMember[]
}

export interface FamilyMember {
  id: string
  name: string
  relationship: string
  dateOfBirth: string
  gender: "male" | "female" | "other"
  medicalHistory: string[]
  allergies: string[]
  currentMedications: string[]
}

export interface HealthMetric {
  id: string
  type: "blood_pressure" | "weight" | "temperature" | "heart_rate" | "blood_sugar"
  value: string
  unit: string
  date: string
  notes?: string
}

export interface PatientAppointment {
  id: string
  doctorName: string
  specialty: string
  date: string
  time: string
  type: "consultation" | "follow-up" | "emergency" | "routine"
  status: "scheduled" | "confirmed" | "completed" | "cancelled"
  notes?: string
  familyMemberId?: string
}
