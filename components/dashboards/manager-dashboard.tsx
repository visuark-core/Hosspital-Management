"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Users, Calendar, Bed, TrendingUp, UserPlus, Settings } from "lucide-react"
import { StaffManagement } from "@/components/manager/staff-management"
import { DoctorManagement } from "@/components/manager/doctor-management"
import { ResourceManagement } from "@/components/manager/resource-management"

export function ManagerDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  if (activeTab !== "overview") {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => setActiveTab("overview")} className="mb-4">
            ← Back to Overview
          </Button>
        </div>

        {activeTab === "staff" && <StaffManagement />}
        {activeTab === "doctors" && <DoctorManagement />}
        {activeTab === "resources" && <ResourceManagement />}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">Hospital Management</h1>
        <p className="text-muted-foreground">Oversee daily operations and staff management</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setActiveTab("staff")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Staff</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">156</div>
            <p className="text-xs text-muted-foreground">+12 from last month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Today's Appointments</CardTitle>
            <Calendar className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">89</div>
            <p className="text-xs text-muted-foreground">+5% from yesterday</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setActiveTab("resources")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Bed Occupancy</CardTitle>
            <Bed className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">78%</div>
            <p className="text-xs text-muted-foreground">234 of 300 beds</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenue</CardTitle>
            <TrendingUp className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">$45.2K</div>
            <p className="text-xs text-muted-foreground">+8% from last week</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common management tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <Button className="h-20 flex flex-col items-center justify-center" onClick={() => setActiveTab("staff")}>
                <Users className="h-6 w-6 mb-2" />
                Manage Staff
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col items-center justify-center bg-transparent"
                onClick={() => setActiveTab("doctors")}
              >
                <UserPlus className="h-6 w-6 mb-2" />
                Manage Doctors
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col items-center justify-center bg-transparent"
                onClick={() => setActiveTab("resources")}
              >
                <Bed className="h-6 w-6 mb-2" />
                Manage Resources
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
                <Calendar className="h-6 w-6 mb-2" />
                View Schedule
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
                <TrendingUp className="h-6 w-6 mb-2" />
                View Reports
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
                <Settings className="h-6 w-6 mb-2" />
                Hospital Settings
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Staff Schedule</CardTitle>
            <CardDescription>Today's staff assignments</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Dr. Sarah Johnson", department: "Cardiology", shift: "Morning", status: "On Duty" },
                { name: "Nurse Mary Wilson", department: "Emergency", shift: "Night", status: "On Duty" },
                { name: "Dr. Mike Chen", department: "Pediatrics", shift: "Afternoon", status: "Break" },
              ].map((staff, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{staff.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {staff.department} • {staff.shift}
                    </p>
                  </div>
                  <Badge variant={staff.status === "On Duty" ? "default" : "secondary"}>{staff.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Department Status</CardTitle>
            <CardDescription>Current department operations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "Emergency", patients: 12, capacity: "High", status: "Busy" },
                { name: "Cardiology", patients: 8, capacity: "Medium", status: "Normal" },
                { name: "Pediatrics", patients: 5, capacity: "Low", status: "Normal" },
                { name: "ICU", patients: 15, capacity: "High", status: "Critical" },
              ].map((dept, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{dept.name}</p>
                    <p className="text-xs text-muted-foreground">{dept.patients} patients</p>
                  </div>
                  <Badge
                    variant={
                      dept.status === "Critical" ? "destructive" : dept.status === "Busy" ? "default" : "secondary"
                    }
                  >
                    {dept.status}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Activities</CardTitle>
            <CardDescription>Latest hospital activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { action: "New Staff Hired", details: "Lisa Chen - Receptionist", time: "2 hours ago" },
                { action: "Equipment Maintenance", details: "X-Ray Machine A - Completed", time: "4 hours ago" },
                { action: "Doctor Schedule Updated", details: "Dr. Sarah Johnson - New slots", time: "6 hours ago" },
                { action: "Resource Allocated", details: "ICU Bed 101 - Assigned", time: "8 hours ago" },
              ].map((activity, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{activity.action}</p>
                    <p className="text-xs text-muted-foreground">{activity.details}</p>
                  </div>
                  <p className="text-xs text-muted-foreground">{activity.time}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
