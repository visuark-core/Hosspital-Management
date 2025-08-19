"use client"

import type React from "react"

import { useAuth } from "@/contexts/auth-context"
import type { UserRole } from "@/types/auth"
import { AdminSidebar } from "./sidebars/admin-sidebar"
import { ManagerSidebar } from "./sidebars/manager-sidebar"
import { StaffSidebar } from "./sidebars/staff-sidebar"
import { DoctorSidebar } from "./sidebars/doctor-sidebar"
import { PatientSidebar } from "./sidebars/patient-sidebar"
import { Header } from "./header"

interface RoleBasedLayoutProps {
  children: React.ReactNode
}

export function RoleBasedLayout({ children }: RoleBasedLayoutProps) {
  const { user } = useAuth()

  if (!user) return null

  const getSidebar = (role: UserRole) => {
    switch (role) {
      case "admin":
        return <AdminSidebar />
      case "hospital-manager":
        return <ManagerSidebar />
      case "staff":
        return <StaffSidebar />
      case "practitioner":
      case "doctor":
        return <DoctorSidebar />
      case "patient":
        return <PatientSidebar />
      default:
        return null
    }
  }

  return (
    <div className="flex h-screen bg-background">
      {getSidebar(user.role)}
      <div className="flex-1 flex flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-auto p-6">{children}</main>
      </div>
    </div>
  )
}
