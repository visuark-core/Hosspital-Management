"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, UserPlus, Edit, Calendar, Users, DollarSign } from "lucide-react"
import type { Doctor } from "@/types/manager"

const mockDoctors: Doctor[] = [
  {
    id: "doc-1",
    name: "Dr. Sarah Johnson",
    email: "sarah.johnson@hospital.com",
    specialization: "Cardiology",
    licenseNumber: "MD-12345",
    department: "Cardiology",
    status: "active",
    availableSlots: ["09:00", "10:00", "11:00", "14:00", "15:00"],
    patientsAssigned: 45,
    consultationFee: 200,
    experience: 12,
    phone: "(555) 123-4567",
  },
  {
    id: "doc-2",
    name: "Dr. Michael Chen",
    email: "michael.chen@hospital.com",
    specialization: "Emergency Medicine",
    licenseNumber: "MD-23456",
    department: "Emergency",
    status: "active",
    availableSlots: ["08:00", "09:00", "10:00", "11:00", "12:00"],
    patientsAssigned: 67,
    consultationFee: 180,
    experience: 8,
    phone: "(555) 234-5678",
  },
  {
    id: "doc-3",
    name: "Dr. Emily Rodriguez",
    email: "emily.rodriguez@hospital.com",
    specialization: "Pediatrics",
    licenseNumber: "MD-34567",
    department: "Pediatrics",
    status: "active",
    availableSlots: ["10:00", "11:00", "14:00", "15:00", "16:00"],
    patientsAssigned: 32,
    consultationFee: 150,
    experience: 6,
    phone: "(555) 345-6789",
  },
  {
    id: "doc-4",
    name: "Dr. Robert Wilson",
    email: "robert.wilson@hospital.com",
    specialization: "Orthopedics",
    licenseNumber: "MD-45678",
    department: "Orthopedics",
    status: "on-leave",
    availableSlots: [],
    patientsAssigned: 28,
    consultationFee: 220,
    experience: 15,
    phone: "(555) 456-7890",
  },
]

export function DoctorManagement() {
  const [doctors, setDoctors] = useState<Doctor[]>(mockDoctors)
  const [searchTerm, setSearchTerm] = useState("")
  const [specializationFilter, setSpecializationFilter] = useState<string>("all")

  const filteredDoctors = doctors.filter((doctor) => {
    const matchesSearch =
      doctor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      doctor.specialization.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesSpecialization = specializationFilter === "all" || doctor.specialization === specializationFilter

    return matchesSearch && matchesSpecialization
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      case "on-leave":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
      case "inactive":
        return "bg-red-100 text-red-800 hover:bg-red-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
  }

  const getSpecializationColor = (specialization: string) => {
    const colors = [
      "bg-blue-100 text-blue-800",
      "bg-green-100 text-green-800",
      "bg-purple-100 text-purple-800",
      "bg-orange-100 text-orange-800",
      "bg-pink-100 text-pink-800",
    ]
    const index = specialization.length % colors.length
    return colors[index]
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Doctor Management</h2>
          <p className="text-muted-foreground">Manage doctors and their schedules</p>
        </div>
        <Button>
          <UserPlus className="mr-2 h-4 w-4" />
          Add Doctor
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Doctors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{doctors.length}</div>
            <p className="text-xs text-muted-foreground">Registered doctors</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Doctors</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{doctors.filter((d) => d.status === "active").length}</div>
            <p className="text-xs text-muted-foreground">Currently available</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{doctors.reduce((sum, d) => sum + d.patientsAssigned, 0)}</div>
            <p className="text-xs text-muted-foreground">Under care</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Specializations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{new Set(doctors.map((d) => d.specialization)).size}</div>
            <p className="text-xs text-muted-foreground">Medical specialties</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Doctors ({filteredDoctors.length})</CardTitle>
              <CardDescription>Manage doctor profiles and assignments</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search doctors..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={specializationFilter} onValueChange={setSpecializationFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Specialization" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Specializations</SelectItem>
                  <SelectItem value="Cardiology">Cardiology</SelectItem>
                  <SelectItem value="Emergency Medicine">Emergency</SelectItem>
                  <SelectItem value="Pediatrics">Pediatrics</SelectItem>
                  <SelectItem value="Orthopedics">Orthopedics</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Doctor</TableHead>
                <TableHead>Specialization</TableHead>
                <TableHead>Patients</TableHead>
                <TableHead>Availability</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredDoctors.map((doctor) => (
                <TableRow key={doctor.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{doctor.name}</p>
                      <p className="text-sm text-muted-foreground">
                        {doctor.experience} years experience • License: {doctor.licenseNumber}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getSpecializationColor(doctor.specialization)}>{doctor.specialization}</Badge>
                    <div className="flex items-center text-sm text-muted-foreground mt-1">
                      <DollarSign className="mr-1 h-3 w-3" />${doctor.consultationFee}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <Users className="mr-2 h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{doctor.patientsAssigned}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium">{doctor.availableSlots.length} slots</p>
                      <p className="text-xs text-muted-foreground">
                        {doctor.availableSlots.length > 0
                          ? `${doctor.availableSlots[0]} - ${doctor.availableSlots[doctor.availableSlots.length - 1]}`
                          : "No slots"}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(doctor.status)}>
                      {doctor.status.replace("-", " ").toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Calendar className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Users className="h-4 w-4" />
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
            <CardTitle>Department Distribution</CardTitle>
            <CardDescription>Doctors by department</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(
                doctors.reduce(
                  (acc, doctor) => {
                    acc[doctor.department] = (acc[doctor.department] || 0) + 1
                    return acc
                  },
                  {} as Record<string, number>,
                ),
              ).map(([department, count]) => (
                <div key={department} className="flex items-center justify-between">
                  <span className="text-sm font-medium">{department}</span>
                  <div className="flex items-center space-x-2">
                    <span className="text-sm text-muted-foreground">{count} doctors</span>
                    <Badge variant="outline">{count}</Badge>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Top Performing Doctors</CardTitle>
            <CardDescription>Based on patient load and availability</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {doctors
                .filter((d) => d.status === "active")
                .sort((a, b) => b.patientsAssigned - a.patientsAssigned)
                .slice(0, 5)
                .map((doctor, index) => (
                  <div key={doctor.id} className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center">
                        <span className="text-sm font-medium">{index + 1}</span>
                      </div>
                      <div>
                        <p className="font-medium text-sm">{doctor.name}</p>
                        <p className="text-xs text-muted-foreground">{doctor.specialization}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{doctor.patientsAssigned} patients</p>
                      <p className="text-xs text-muted-foreground">{doctor.availableSlots.length} slots</p>
                    </div>
                  </div>
                ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
