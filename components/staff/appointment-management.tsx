"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Calendar, Clock, User, AlertTriangle, CheckCircle, XCircle } from "lucide-react"
import type { PatientAppointment } from "@/types/staff"

const mockAppointments: PatientAppointment[] = [
  {
    id: "apt-1",
    patientId: "pat-1",
    patientName: "John Smith",
    doctorId: "doc-1",
    doctorName: "Dr. Sarah Johnson",
    department: "Cardiology",
    date: "2024-12-16",
    time: "09:00",
    type: "consultation",
    status: "scheduled",
    symptoms: "Chest pain, shortness of breath",
    priority: "high",
  },
  {
    id: "apt-2",
    patientId: "pat-2",
    patientName: "Sarah Johnson",
    doctorId: "doc-2",
    doctorName: "Dr. Michael Chen",
    department: "Emergency",
    date: "2024-12-16",
    time: "10:30",
    type: "emergency",
    status: "in-progress",
    symptoms: "Severe headache, nausea",
    priority: "urgent",
  },
  {
    id: "apt-3",
    patientId: "pat-3",
    patientName: "Michael Brown",
    doctorId: "doc-3",
    doctorName: "Dr. Emily Rodriguez",
    department: "Pediatrics",
    date: "2024-12-16",
    time: "14:00",
    type: "checkup",
    status: "confirmed",
    symptoms: "Regular checkup",
    priority: "low",
  },
  {
    id: "apt-4",
    patientId: "pat-1",
    patientName: "John Smith",
    doctorId: "doc-1",
    doctorName: "Dr. Sarah Johnson",
    department: "Cardiology",
    date: "2024-12-15",
    time: "15:30",
    type: "follow-up",
    status: "completed",
    notes: "Patient responded well to treatment",
    priority: "medium",
  },
  {
    id: "apt-5",
    patientId: "pat-4",
    patientName: "Lisa Wilson",
    doctorId: "doc-2",
    doctorName: "Dr. Michael Chen",
    department: "Emergency",
    date: "2024-12-16",
    time: "11:45",
    type: "consultation",
    status: "no-show",
    symptoms: "Back pain",
    priority: "medium",
  },
]

export function AppointmentManagement() {
  const [appointments, setAppointments] = useState<PatientAppointment[]>(mockAppointments)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")
  const [dateFilter, setDateFilter] = useState<string>("today")

  const today = new Date().toISOString().split("T")[0]

  const filteredAppointments = appointments.filter((appointment) => {
    const matchesSearch =
      appointment.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.doctorName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      appointment.department.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || appointment.status === statusFilter

    const matchesDate =
      dateFilter === "all" ||
      (dateFilter === "today" && appointment.date === today) ||
      (dateFilter === "upcoming" && appointment.date >= today)

    return matchesSearch && matchesStatus && matchesDate
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "scheduled":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200"
      case "confirmed":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      case "in-progress":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
      case "completed":
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
      case "cancelled":
        return "bg-red-100 text-red-800 hover:bg-red-200"
      case "no-show":
        return "bg-orange-100 text-orange-800 hover:bg-orange-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "bg-red-100 text-red-800"
      case "high":
        return "bg-orange-100 text-orange-800"
      case "medium":
        return "bg-yellow-100 text-yellow-800"
      case "low":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "emergency":
        return "bg-red-100 text-red-800"
      case "surgery":
        return "bg-purple-100 text-purple-800"
      case "consultation":
        return "bg-blue-100 text-blue-800"
      case "follow-up":
        return "bg-green-100 text-green-800"
      case "checkup":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const updateAppointmentStatus = (appointmentId: string, newStatus: string) => {
    setAppointments((prev) =>
      prev.map((apt) => (apt.id === appointmentId ? { ...apt, status: newStatus as any } : apt)),
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Appointment Management</h2>
          <p className="text-muted-foreground">Manage patient appointments and schedules</p>
        </div>
        <Button>
          <Calendar className="mr-2 h-4 w-4" />
          Schedule Appointment
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-5 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Today's Total</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{appointments.filter((a) => a.date === today).length}</div>
            <p className="text-xs text-muted-foreground">Appointments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">In Progress</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{appointments.filter((a) => a.status === "in-progress").length}</div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{appointments.filter((a) => a.status === "completed").length}</div>
            <p className="text-xs text-muted-foreground">Finished today</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">No Shows</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{appointments.filter((a) => a.status === "no-show").length}</div>
            <p className="text-xs text-muted-foreground">Missed appointments</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Urgent</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{appointments.filter((a) => a.priority === "urgent").length}</div>
            <p className="text-xs text-muted-foreground">High priority</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Appointments ({filteredAppointments.length})</CardTitle>
              <CardDescription>Manage patient appointments and check-ins</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search appointments..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={dateFilter} onValueChange={setDateFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Date" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Dates</SelectItem>
                  <SelectItem value="today">Today</SelectItem>
                  <SelectItem value="upcoming">Upcoming</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="scheduled">Scheduled</SelectItem>
                  <SelectItem value="confirmed">Confirmed</SelectItem>
                  <SelectItem value="in-progress">In Progress</SelectItem>
                  <SelectItem value="completed">Completed</SelectItem>
                  <SelectItem value="cancelled">Cancelled</SelectItem>
                  <SelectItem value="no-show">No Show</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient & Doctor</TableHead>
                <TableHead>Date & Time</TableHead>
                <TableHead>Type & Priority</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Symptoms/Notes</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredAppointments.map((appointment) => (
                <TableRow key={appointment.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{appointment.patientName}</p>
                      <p className="text-sm text-muted-foreground">{appointment.doctorName}</p>
                      <p className="text-xs text-muted-foreground">{appointment.department}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm font-medium">{new Date(appointment.date).toLocaleDateString()}</p>
                        <div className="flex items-center text-xs text-muted-foreground">
                          <Clock className="mr-1 h-3 w-3" />
                          {appointment.time}
                        </div>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <Badge className={getTypeColor(appointment.type)}>{appointment.type.toUpperCase()}</Badge>
                      <Badge variant="outline" className={getPriorityColor(appointment.priority)}>
                        {appointment.priority.toUpperCase()}
                      </Badge>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(appointment.status)}>
                      {appointment.status.replace("-", " ").toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="max-w-xs">
                      <p className="text-sm truncate">{appointment.symptoms || appointment.notes || "No notes"}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-1">
                      {appointment.status === "scheduled" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updateAppointmentStatus(appointment.id, "confirmed")}
                        >
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        </Button>
                      )}
                      {appointment.status === "confirmed" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updateAppointmentStatus(appointment.id, "in-progress")}
                        >
                          <User className="h-4 w-4 text-blue-600" />
                        </Button>
                      )}
                      {appointment.status === "in-progress" && (
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => updateAppointmentStatus(appointment.id, "completed")}
                        >
                          <CheckCircle className="h-4 w-4 text-green-600" />
                        </Button>
                      )}
                      <Button
                        variant="ghost"
                        size="sm"
                        onClick={() => updateAppointmentStatus(appointment.id, "cancelled")}
                      >
                        <XCircle className="h-4 w-4 text-red-600" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Appointment Types</CardTitle>
            <CardDescription>Distribution of appointment types</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(
                appointments.reduce(
                  (acc, apt) => {
                    acc[apt.type] = (acc[apt.type] || 0) + 1
                    return acc
                  },
                  {} as Record<string, number>,
                ),
              ).map(([type, count]) => (
                <div key={type} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge className={getTypeColor(type)}>{type.toUpperCase()}</Badge>
                  </div>
                  <span className="font-semibold">{count}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Priority Alerts</CardTitle>
            <CardDescription>High priority appointments requiring attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {appointments
                .filter((apt) => apt.priority === "urgent" || apt.priority === "high")
                .slice(0, 5)
                .map((appointment) => (
                  <div key={appointment.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <AlertTriangle
                        className={`h-4 w-4 ${appointment.priority === "urgent" ? "text-red-500" : "text-orange-500"}`}
                      />
                      <div>
                        <p className="font-medium text-sm">{appointment.patientName}</p>
                        <p className="text-xs text-muted-foreground">
                          {appointment.doctorName} • {appointment.time}
                        </p>
                      </div>
                    </div>
                    <Badge className={getPriorityColor(appointment.priority)}>
                      {appointment.priority.toUpperCase()}
                    </Badge>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
