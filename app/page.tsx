"use client"

import { useAuth } from "@/contexts/auth-context"
import { LoginForm } from "@/components/auth/login-form"
import { RoleBasedLayout } from "@/components/layout/role-based-layout"
import { AdminDashboard } from "@/components/dashboards/admin-dashboard"
import { ManagerDashboard } from "@/components/dashboards/manager-dashboard"
import { StaffDashboard } from "@/components/dashboards/staff-dashboard"
import { DoctorDashboard } from "@/components/dashboards/doctor-dashboard"
import { PatientDashboard } from "@/components/dashboards/patient-dashboard"
import { AuthProvider } from "@/contexts/auth-context"

function DashboardContent() {
  const { user, isLoading } = useAuth()

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
      </div>
    )
  }

  if (!user) {
    return <LoginForm />
  }

  const getDashboard = () => {
    switch (user.role) {
      case "admin":
        return <AdminDashboard />
      case "hospital-manager":
        return <ManagerDashboard />
      case "staff":
        return <StaffDashboard />
      case "practitioner":
      case "doctor":
        return <DoctorDashboard />
      case "patient":
        return <PatientDashboard />
      default:
        return <div>Unknown role</div>
    }
  }

  return <RoleBasedLayout>{getDashboard()}</RoleBasedLayout>
}

export default function HomePage() {
  return (
    <AuthProvider>
      <DashboardContent />
    </AuthProvider>
  )
}
