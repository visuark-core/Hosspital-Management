"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Calendar, Users, Heart, FileText, MessageCircle, Bell, Activity, Pill } from "lucide-react"
import { HealthDashboard } from "@/components/patient/health-dashboard"
import { FamilyManagement } from "@/components/patient/family-management"
import { AppointmentBooking } from "@/components/patient/appointment-booking"

export function PatientDashboard() {
  const [activeView, setActiveView] = useState("overview")

  if (activeView !== "overview") {
    switch (activeView) {
      case "health":
        return <HealthDashboard />
      case "family":
        return <FamilyManagement />
      case "appointments":
        return <AppointmentBooking />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Patient Portal</h1>
          <p className="text-muted-foreground">Manage your health, appointments, and family care</p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm">
            <MessageCircle className="h-4 w-4 mr-2" />
            Messages
          </Button>
          <Button variant="outline" size="sm">
            <Bell className="h-4 w-4 mr-2" />
            Notifications
          </Button>
        </div>
      </div>

      {/* Health Overview Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="border-border hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Upcoming Appointments</CardTitle>
            <Calendar className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">3</div>
            <p className="text-xs text-muted-foreground">Next: Tomorrow 2:00 PM</p>
            <div className="flex items-center gap-1 mt-2">
              <div className="w-2 h-2 bg-green-500 rounded-full"></div>
              <span className="text-xs text-green-600">All confirmed</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Family Members</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">4</div>
            <p className="text-xs text-muted-foreground">Under your account</p>
            <div className="flex items-center gap-1 mt-2">
              <Activity className="h-3 w-3 text-blue-500" />
              <span className="text-xs text-blue-600">2 upcoming appointments</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Health Score</CardTitle>
            <Heart className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">85%</div>
            <p className="text-xs text-muted-foreground">Good health status</p>
            <div className="flex items-center gap-1 mt-2">
              <Heart className="h-3 w-3 text-red-500" />
              <span className="text-xs text-red-600">BP slightly elevated</span>
            </div>
          </CardContent>
        </Card>

        <Card className="border-border hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Medications</CardTitle>
            <Pill className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">3</div>
            <p className="text-xs text-muted-foreground">Current prescriptions</p>
            <div className="flex items-center gap-1 mt-2">
              <Pill className="h-3 w-3 text-orange-500" />
              <span className="text-xs text-orange-600">1 refill needed</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <Card className="border-border">
        <CardHeader>
          <CardTitle className="text-foreground">Quick Actions</CardTitle>
          <CardDescription>Common tasks and services</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <Button
              onClick={() => setActiveView("appointments")}
              className="h-20 flex flex-col items-center justify-center gap-2 bg-primary hover:bg-primary/90"
            >
              <Calendar className="h-6 w-6" />
              <span className="text-sm">Book Appointment</span>
            </Button>
            <Button
              onClick={() => setActiveView("family")}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 border-border hover:bg-muted/50 bg-transparent"
            >
              <Users className="h-6 w-6 text-primary" />
              <span className="text-sm text-foreground">Manage Family</span>
            </Button>
            <Button
              onClick={() => setActiveView("health")}
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 border-border hover:bg-muted/50 bg-transparent"
            >
              <Heart className="h-6 w-6 text-primary" />
              <span className="text-sm text-foreground">Health Tracking</span>
            </Button>
            <Button
              variant="outline"
              className="h-20 flex flex-col items-center justify-center gap-2 border-border hover:bg-muted/50 bg-transparent"
            >
              <FileText className="h-6 w-6 text-primary" />
              <span className="text-sm text-foreground">Medical Records</span>
            </Button>
          </div>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Recent Activity</CardTitle>
            <CardDescription>Your latest healthcare interactions</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  action: "Appointment Booked",
                  doctor: "Dr. Sarah Wilson",
                  date: "Jan 20, 2024",
                  status: "Confirmed",
                  type: "appointment",
                },
                {
                  action: "Lab Results Available",
                  test: "Blood Work Panel",
                  date: "Jan 18, 2024",
                  status: "Available",
                  type: "results",
                },
                {
                  action: "Prescription Refilled",
                  medication: "Lisinopril 10mg",
                  date: "Jan 15, 2024",
                  status: "Ready for Pickup",
                  type: "prescription",
                },
                {
                  action: "Health Metrics Updated",
                  test: "Blood Pressure Reading",
                  date: "Jan 14, 2024",
                  status: "Normal Range",
                  type: "health",
                },
              ].map((activity, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 border border-border rounded-lg hover:bg-muted/20"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 rounded-full bg-primary/10">
                      {activity.type === "appointment" && <Calendar className="h-4 w-4 text-primary" />}
                      {activity.type === "results" && <FileText className="h-4 w-4 text-primary" />}
                      {activity.type === "prescription" && <Pill className="h-4 w-4 text-primary" />}
                      {activity.type === "health" && <Heart className="h-4 w-4 text-primary" />}
                    </div>
                    <div>
                      <p className="font-medium text-foreground">{activity.action}</p>
                      <p className="text-sm text-muted-foreground">
                        {activity.doctor || activity.test || activity.medication} • {activity.date}
                      </p>
                    </div>
                  </div>
                  <Badge variant="default" className="bg-primary/10 text-primary hover:bg-primary/20">
                    {activity.status}
                  </Badge>
                </div>
              ))}
            </div>
            <Button variant="outline" className="w-full mt-4 border-border hover:bg-muted/50 bg-transparent">
              View All Activity
            </Button>
          </CardContent>
        </Card>

        {/* Health Summary */}
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Health Summary</CardTitle>
            <CardDescription>Your current health status and goals</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Blood Pressure</span>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  Normal
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Heart Rate</span>
                <Badge variant="outline" className="bg-green-50 text-green-700 border-green-200">
                  Good
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Weight</span>
                <Badge variant="outline" className="bg-blue-50 text-blue-700 border-blue-200">
                  Stable
                </Badge>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-foreground">Sleep Quality</span>
                <Badge variant="outline" className="bg-yellow-50 text-yellow-700 border-yellow-200">
                  Improving
                </Badge>
              </div>
            </div>

            <div className="pt-4 border-t border-border">
              <h4 className="font-medium text-foreground mb-3">Health Goals Progress</h4>
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-foreground">Daily Steps</span>
                    <span className="text-sm text-muted-foreground">7,500 / 10,000</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "75%" }}></div>
                  </div>
                </div>
                <div>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-sm text-foreground">Water Intake</span>
                    <span className="text-sm text-muted-foreground">6 / 8 glasses</span>
                  </div>
                  <div className="w-full bg-muted rounded-full h-2">
                    <div className="bg-primary h-2 rounded-full" style={{ width: "75%" }}></div>
                  </div>
                </div>
              </div>
            </div>

            <Button onClick={() => setActiveView("health")} className="w-full bg-primary hover:bg-primary/90">
              View Detailed Health Dashboard
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
