"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Building2, Users, Activity, Shield, Plus, Eye } from "lucide-react"
import { HospitalManagement } from "@/components/admin/hospital-management"
import { UserManagement } from "@/components/admin/user-management"
import { SystemAnalytics } from "@/components/admin/system-analytics"

export function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("overview")

  if (activeTab !== "overview") {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => setActiveTab("overview")} className="mb-4">
            ← Back to Overview
          </Button>
        </div>

        {activeTab === "hospitals" && <HospitalManagement />}
        {activeTab === "users" && <UserManagement />}
        {activeTab === "analytics" && <SystemAnalytics />}
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold">System Administration</h1>
        <p className="text-muted-foreground">Manage hospitals, users, and system-wide settings</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setActiveTab("hospitals")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Total Hospitals</CardTitle>
            <Building2 className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">12</div>
            <p className="text-xs text-muted-foreground">+2 from last month</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setActiveTab("users")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Users</CardTitle>
            <Users className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3,249</div>
            <p className="text-xs text-muted-foreground">+180 from last month</p>
          </CardContent>
        </Card>

        <Card className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => setActiveTab("analytics")}>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">System Health</CardTitle>
            <Activity className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">99.9%</div>
            <p className="text-xs text-muted-foreground">Uptime this month</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Security Alerts</CardTitle>
            <Shield className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">3</div>
            <p className="text-xs text-muted-foreground">Requires attention</p>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Quick Actions</CardTitle>
            <CardDescription>Common administrative tasks</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              <Button
                className="h-20 flex flex-col items-center justify-center"
                onClick={() => setActiveTab("hospitals")}
              >
                <Building2 className="h-6 w-6 mb-2" />
                Manage Hospitals
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col items-center justify-center bg-transparent"
                onClick={() => setActiveTab("users")}
              >
                <Users className="h-6 w-6 mb-2" />
                Manage Users
              </Button>
              <Button
                variant="outline"
                className="h-20 flex flex-col items-center justify-center bg-transparent"
                onClick={() => setActiveTab("analytics")}
              >
                <Activity className="h-6 w-6 mb-2" />
                View Analytics
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
                <Shield className="h-6 w-6 mb-2" />
                Security Settings
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
                <Plus className="h-6 w-6 mb-2" />
                Add Hospital
              </Button>
              <Button variant="outline" className="h-20 flex flex-col items-center justify-center bg-transparent">
                <Eye className="h-6 w-6 mb-2" />
                System Logs
              </Button>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent Hospital Registrations</CardTitle>
            <CardDescription>New hospitals added to the system</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { name: "City General Hospital", location: "Downtown", status: "Active" },
                { name: "Regional Medical Center", location: "Suburbs", status: "Pending" },
                { name: "Emergency Care Unit", location: "North District", status: "Active" },
              ].map((hospital, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{hospital.name}</p>
                    <p className="text-xs text-muted-foreground">{hospital.location}</p>
                  </div>
                  <Badge variant={hospital.status === "Active" ? "default" : "secondary"}>{hospital.status}</Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>System Alerts</CardTitle>
            <CardDescription>Important system notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                { type: "Security", message: "Failed login attempts detected", priority: "High", time: "2 hours ago" },
                { type: "System", message: "Database backup completed", priority: "Low", time: "4 hours ago" },
                { type: "Update", message: "New version available", priority: "Medium", time: "1 day ago" },
              ].map((alert, index) => (
                <div key={index} className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-sm">{alert.message}</p>
                    <p className="text-xs text-muted-foreground">
                      {alert.type} • {alert.time}
                    </p>
                  </div>
                  <Badge
                    variant={
                      alert.priority === "High" ? "destructive" : alert.priority === "Medium" ? "default" : "secondary"
                    }
                  >
                    {alert.priority}
                  </Badge>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Performance Metrics</CardTitle>
            <CardDescription>Key system performance indicators</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <span className="text-sm">Average Response Time</span>
                <span className="font-semibold">245ms</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Active Sessions</span>
                <span className="font-semibold">1,247</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">API Requests (24h)</span>
                <span className="font-semibold">45.2K</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm">Error Rate</span>
                <span className="font-semibold text-green-600">0.02%</span>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
