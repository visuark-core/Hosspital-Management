export type UserRole = "admin" | "hospital-manager" | "staff" | "practitioner" | "doctor" | "patient"

export interface User {
  id: string
  email: string
  name: string
  role: UserRole
  hospitalId?: string
  avatar?: string
  isActive: boolean
}

export interface AuthContextType {
  user: User | null
  login: (email: string, password: string) => Promise<void>
  logout: () => void
  isLoading: boolean
}
