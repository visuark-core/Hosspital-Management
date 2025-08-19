export interface Hospital {
  id: string
  name: string
  address: string
  city: string
  state: string
  zipCode: string
  phone: string
  email: string
  website?: string
  managerId?: string
  managerName?: string
  status: "active" | "pending" | "inactive"
  departments: string[]
  bedCapacity: number
  currentOccupancy: number
  establishedDate: string
  licenseNumber: string
}

export interface SystemUser {
  id: string
  name: string
  email: string
  role: "admin" | "hospital-manager" | "staff" | "practitioner" | "doctor" | "patient"
  hospitalId?: string
  hospitalName?: string
  status: "active" | "inactive" | "pending"
  lastLogin?: string
  createdAt: string
}
