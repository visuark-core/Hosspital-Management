"use client"

import { createContext, useContext, useState, useEffect, type ReactNode } from "react"
import type { User, AuthContextType } from "@/types/auth"

const AuthContext = createContext<AuthContextType | undefined>(undefined)

const mockUsers: User[] = [
  {
    id: "1",
    email: "admin@hospital.com",
    name: "System Administrator",
    role: "admin",
    isActive: true,
  },
  {
    id: "2",
    email: "manager@hospital.com",
    name: "Hospital Manager",
    role: "hospital-manager",
    hospitalId: "hosp-1",
    isActive: true,
  },
  {
    id: "3",
    email: "staff@hospital.com",
    name: "Medical Staff",
    role: "staff",
    hospitalId: "hosp-1",
    isActive: true,
  },
  {
    id: "4",
    email: "doctor@hospital.com",
    name: "Dr. Sarah Johnson",
    role: "doctor",
    hospitalId: "hosp-1",
    isActive: true,
  },
  {
    id: "5",
    email: "patient@email.com",
    name: "John Patient",
    role: "patient",
    isActive: true,
  },
]

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    // Check for stored user session
    const storedUser = localStorage.getItem("healthcare-user")
    if (storedUser) {
      setUser(JSON.parse(storedUser))
    }
    setIsLoading(false)
  }, [])

  const login = async (email: string, password: string) => {
    setIsLoading(true)

    // Mock authentication - find user by email
    const foundUser = mockUsers.find((u) => u.email === email)

    if (foundUser && password === "demo123") {
      setUser(foundUser)
      localStorage.setItem("healthcare-user", JSON.stringify(foundUser))
    } else {
      throw new Error("Invalid credentials")
    }

    setIsLoading(false)
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem("healthcare-user")
  }

  return <AuthContext.Provider value={{ user, login, logout, isLoading }}>{children}</AuthContext.Provider>
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
