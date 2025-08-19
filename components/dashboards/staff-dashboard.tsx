"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { UserPlus, Calendar, FileText, Clock, CreditCard, Users } from "lucide-react"
import { PatientRegistration } from "@/components/staff/patient-registration"
import { AppointmentManagement } from "@/components/staff/appointment-management"
import { BillingManagement } from "@/components/staff/billing-management"

export function StaffDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  if (activeTab !== "overview") {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => setActiveTab("overview")} className="mb-4">
            ← Back to Overview
          </Button>
        </div>

        {activeTab === "registration" && <PatientRegistration />}
        {activeTab === "appointments" && <AppointmentManagement />}
        {activeTab === "billing" && <BillingManagement />}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Staff Dashboard</h1>
        <p className="text-muted-foreground">Manage patient registration, appointments, and daily tasks</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setActiveTab("registration")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Registrations</CardTitle>
            <UserPlus className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">23</div>
            <p className="text-xs text-muted-foreground">+3 from yesterday</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setActiveTab("appointments")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Appointments</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">67</div>
            <p className="text-xs text-muted-foreground">Scheduled today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Pending Tasks</CardTitle>
            <Clock className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">8</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setActiveTab("billing")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Records Updated</CardTitle>
            <FileText className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">34</div>
            <p className="text-xs text-muted-foreground">This week</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common daily tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <Button
                className="h-20 flex flex-col items-center justify-center"
                onClick={() => setActiveTab("registration")}
              >
                <UserPlus className="h-6 w-6 mb-2" />
                Register Patient
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col items-center justify-center bg-transparent"
                onClick={() => setActiveTab("appointments")}
              >
                <Calendar className="h-6 w-6 mb-2" />
                Schedule Appointment
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
                <FileText className="h-6 w-6 mb-2" />
                Update Records
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
                <Clock className="h-6 w-6 mb-2" />
                Check-in Patient
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col items-center justify-center bg-transparent"
                onClick={() => setActiveTab("billing")}
              >
                <CreditCard className="h-6 w-6 mb-2" />
                Process Payment
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
                <Users className="h-6 w-6 mb-2" />
                Patient Records
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Today's Schedule</CardTitle>
            <CardDescription>Your assigned tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { task: "Morning Patient Check-ins", time: "08:00 - 10:00", status: "Completed" },
                { task: "Insurance Verification", time: "10:00 - 12:00", status: "In Progress" },
                { task: "Billing Review", time: "14:00 - 16:00", status: "Pending" },
                { task: "Patient Follow-ups", time: "16:00 - 17:00", status: "Pending" },
              ].map((item, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{item.task}</p>
                    <p className="text-xs text-muted-foreground">{item.time}</p>
                  </div>
                  <Badge
                    variant={
                      item.status === "Completed" ? "default" : item.status === "In Progress" ? "secondary" : "outline"
                    }
                  >
                    {item.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest patient interactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: "Patient Registration", patient: "John Smith", time: "10 minutes ago", status: "Completed" },
                {
                  action: "Appointment Scheduled",
                  patient: "Mary Johnson",
                  time: "25 minutes ago",
                  status: "Confirmed",
                },
                { action: "Record Updated", patient: "David Wilson", time: "1 hour ago", status: "Completed" },
                { action: "Payment Processed", patient: "Sarah Brown", time: "2 hours ago", status: "Completed" },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">
                      {activity.patient} • {activity.time}
                    </p>
                  </div>
                  <Badge variant="default">{activity.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Department Metrics</CardTitle>
            <CardDescription>Today's performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Patient Satisfaction</span>
                <span className="font-semibold text-green-600">94%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Average Wait Time</span>
                <span className="font-semibold">12 minutes</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Check-in Efficiency</span>
                <span className="font-semibold text-green-600">98%</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Billing Accuracy</span>
                <span className="font-semibold text-green-600">99.2%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
