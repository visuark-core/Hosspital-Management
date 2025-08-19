"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import {
  Calendar,
  Users,
  MessageCircle,
  Video,
  Stethoscope,
  FileText,
  Pill,
  Clock,
  AlertCircle,
  TrendingUp,
  Activity,
} from "lucide-react"
import PatientConsultations from "@/components/doctor/patient-consultations"
import MedicalRecords from "@/components/doctor/medical-records"
import PrescriptionManagement from "@/components/doctor/prescription-management"

export function DoctorDashboard() {
  const [activeView, setActiveView] = useState("overview")

  if (activeView !== "overview") {
    switch (activeView) {
      case "consultations":
        return <PatientConsultations />
      case "records":
        return <MedicalRecords />
      case "prescriptions":
        return <PrescriptionManagement />
      default:
        return null
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Medical Dashboard</h1>
          <p className="text-gray-600">Manage appointments, consultations, and patient care</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-gray-600">
          <Clock className="h-4 w-4" />
          <span>
            {new Date().toLocaleDateString()} - {new Date().toLocaleTimeString()}
          </span>
        </div>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Today's Appointments</CardTitle>
            <Calendar className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">12</div>
            <p className="text-xs text-gray-600">3 online, 9 in-person</p>
            <div className="flex items-center gap-1 mt-2">
              <div className="w-2 h-2 bg-yellow-400 rounded-full"></div>
              <span className="text-xs text-gray-600">2 waiting</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Active Patients</CardTitle>
            <Users className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">89</div>
            <p className="text-xs text-gray-600">Under your care</p>
            <div className="flex items-center gap-1 mt-2">
              <TrendingUp className="h-3 w-3 text-green-500" />
              <span className="text-xs text-green-600">+5 this week</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Unread Messages</CardTitle>
            <MessageCircle className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">7</div>
            <p className="text-xs text-gray-600">From patients</p>
            <div className="flex items-center gap-1 mt-2">
              <AlertCircle className="h-3 w-3 text-red-500" />
              <span className="text-xs text-red-600">2 urgent</span>
            </div>
          </CardContent>
        </Card>

        <Card className="hover:shadow-md transition-shadow">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-gray-700">Prescriptions Today</CardTitle>
            <Pill className="h-4 w-4 text-emerald-600" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-gray-900">15</div>
            <p className="text-xs text-gray-600">Issued today</p>
            <div className="flex items-center gap-1 mt-2">
              <Activity className="h-3 w-3 text-blue-500" />
              <span className="text-xs text-blue-600">3 renewals</span>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Button
          onClick={() => setActiveView("consultations")}
          className="h-20 flex flex-col items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700"
        >
          <Stethoscope className="h-6 w-6" />
          <span className="text-sm">Consultations</span>
        </Button>
        <Button
          onClick={() => setActiveView("records")}
          variant="outline"
          className="h-20 flex flex-col items-center justify-center gap-2 border-emerald-200 hover:bg-emerald-50"
        >
          <FileText className="h-6 w-6 text-emerald-600" />
          <span className="text-sm text-emerald-700">Medical Records</span>
        </Button>
        <Button
          onClick={() => setActiveView("prescriptions")}
          variant="outline"
          className="h-20 flex flex-col items-center justify-center gap-2 border-emerald-200 hover:bg-emerald-50"
        >
          <Pill className="h-6 w-6 text-emerald-600" />
          <span className="text-sm text-emerald-700">Prescriptions</span>
        </Button>
        <Button
          variant="outline"
          className="h-20 flex flex-col items-center justify-center gap-2 border-emerald-200 hover:bg-emerald-50 bg-transparent"
        >
          <Video className="h-6 w-6 text-emerald-600" />
          <span className="text-sm text-emerald-700">Video Calls</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Today's Schedule */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-emerald-600" />
              Today's Schedule
            </CardTitle>
            <CardDescription>Your upcoming appointments and consultations</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  time: "09:00 AM",
                  patient: "Sarah Wilson",
                  type: "In-person",
                  status: "Confirmed",
                  reason: "Annual checkup",
                  priority: "routine",
                },
                {
                  time: "10:30 AM",
                  patient: "Mike Johnson",
                  type: "Online",
                  status: "Waiting",
                  reason: "Follow-up diabetes",
                  priority: "medium",
                },
                {
                  time: "02:00 PM",
                  patient: "Emma Davis",
                  type: "In-person",
                  status: "Confirmed",
                  reason: "Chest pain evaluation",
                  priority: "high",
                },
                {
                  time: "03:30 PM",
                  patient: "Robert Chen",
                  type: "Online",
                  status: "Confirmed",
                  reason: "Prescription review",
                  priority: "routine",
                },
              ].map((appointment, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-900">{appointment.patient}</p>
                      {appointment.priority === "high" && <AlertCircle className="h-4 w-4 text-red-500" />}
                    </div>
                    <p className="text-sm text-gray-600">{appointment.reason}</p>
                    <p className="text-xs text-gray-500">
                      {appointment.time} • {appointment.type}
                    </p>
                  </div>
                  <Badge
                    variant={appointment.status === "Waiting" ? "secondary" : "default"}
                    className={appointment.status === "Waiting" ? "bg-yellow-100 text-yellow-800" : ""}
                  >
                    {appointment.status}
                  </Badge>
                </div>
              ))}
            </div>
            <Button
              onClick={() => setActiveView("consultations")}
              className="w-full mt-4 bg-emerald-600 hover:bg-emerald-700"
            >
              View All Consultations
            </Button>
          </CardContent>
        </Card>

        {/* Patient Messages & Alerts */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <MessageCircle className="h-5 w-5 text-emerald-600" />
              Patient Messages & Alerts
            </CardTitle>
            <CardDescription>Recent patient communications and urgent notifications</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {[
                {
                  patient: "John Smith",
                  message: "Question about medication dosage for Lisinopril",
                  time: "5 min ago",
                  urgent: false,
                  type: "message",
                },
                {
                  patient: "Lisa Brown",
                  message: "Experiencing side effects from new prescription",
                  time: "15 min ago",
                  urgent: true,
                  type: "alert",
                },
                {
                  patient: "Tom Wilson",
                  message: "Follow-up appointment request for diabetes management",
                  time: "1 hour ago",
                  urgent: false,
                  type: "request",
                },
                {
                  patient: "Maria Garcia",
                  message: "Blood pressure readings have been elevated",
                  time: "2 hours ago",
                  urgent: true,
                  type: "alert",
                },
              ].map((msg, index) => (
                <div
                  key={index}
                  className="flex items-start justify-between p-3 rounded-lg border border-gray-100 hover:bg-gray-50"
                >
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-gray-900">{msg.patient}</p>
                      {msg.type === "alert" && <AlertCircle className="h-4 w-4 text-red-500" />}
                    </div>
                    <p className="text-sm text-gray-700 mt-1">{msg.message}</p>
                    <p className="text-xs text-gray-500 mt-1">{msg.time}</p>
                  </div>
                  {msg.urgent && (
                    <Badge variant="destructive" className="ml-2">
                      Urgent
                    </Badge>
                  )}
                </div>
              ))}
            </div>
            <Button
              variant="outline"
              className="w-full mt-4 border-emerald-200 text-emerald-700 hover:bg-emerald-50 bg-transparent"
            >
              View All Messages
            </Button>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-emerald-600" />
            Recent Activity Summary
          </CardTitle>
          <CardDescription>Overview of your recent medical activities</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">24</div>
              <p className="text-sm text-gray-600">Consultations This Week</p>
              <div className="flex items-center justify-center gap-1 mt-1">
                <TrendingUp className="h-3 w-3 text-green-500" />
                <span className="text-xs text-green-600">+12% from last week</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">47</div>
              <p className="text-sm text-gray-600">Prescriptions Issued</p>
              <div className="flex items-center justify-center gap-1 mt-1">
                <Activity className="h-3 w-3 text-blue-500" />
                <span className="text-xs text-blue-600">8 renewals, 39 new</span>
              </div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-gray-900">156</div>
              <p className="text-sm text-gray-600">Medical Records Updated</p>
              <div className="flex items-center justify-center gap-1 mt-1">
                <FileText className="h-3 w-3 text-purple-500" />
                <span className="text-xs text-purple-600">All up to date</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
