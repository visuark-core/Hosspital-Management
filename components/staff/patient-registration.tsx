"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Search, UserPlus, Edit, Eye, Phone, Mail, Calendar } from "lucide-react"
import type { Patient } from "@/types/staff"

const mockPatients: Patient[] = [
  {
    id: "pat-1",
    firstName: "John",
    lastName: "Smith",
    email: "john.smith@email.com",
    phone: "(555) 123-4567",
    dateOfBirth: "1985-03-15",
    gender: "male",
    address: "123 Main Street",
    city: "Downtown",
    state: "CA",
    zipCode: "90210",
    emergencyContact: {
      name: "Jane Smith",
      relationship: "Spouse",
      phone: "(555) 987-6543",
    },
    insurance: {
      provider: "Blue Cross",
      policyNumber: "BC123456789",
      groupNumber: "GRP001",
    },
    medicalHistory: ["Hypertension", "Diabetes Type 2"],
    allergies: ["Penicillin", "Shellfish"],
    medications: ["Metformin", "Lisinopril"],
    status: "active",
    registrationDate: "2024-01-15",
    lastVisit: "2024-12-10",
  },
  {
    id: "pat-2",
    firstName: "Sarah",
    lastName: "Johnson",
    email: "sarah.johnson@email.com",
    phone: "(555) 234-5678",
    dateOfBirth: "1992-07-22",
    gender: "female",
    address: "456 Oak Avenue",
    city: "Suburbs",
    state: "CA",
    zipCode: "90211",
    emergencyContact: {
      name: "Mike Johnson",
      relationship: "Brother",
      phone: "(555) 876-5432",
    },
    insurance: {
      provider: "Aetna",
      policyNumber: "AET987654321",
    },
    medicalHistory: ["Asthma"],
    allergies: ["Pollen"],
    medications: ["Albuterol Inhaler"],
    status: "active",
    registrationDate: "2024-03-20",
    lastVisit: "2024-12-08",
  },
  {
    id: "pat-3",
    firstName: "Michael",
    lastName: "Brown",
    email: "michael.brown@email.com",
    phone: "(555) 345-6789",
    dateOfBirth: "1978-11-08",
    gender: "male",
    address: "789 Pine Road",
    city: "North District",
    state: "CA",
    zipCode: "90212",
    emergencyContact: {
      name: "Lisa Brown",
      relationship: "Wife",
      phone: "(555) 765-4321",
    },
    insurance: {
      provider: "Kaiser Permanente",
      policyNumber: "KP456789123",
    },
    medicalHistory: [],
    allergies: [],
    medications: [],
    status: "pending",
    registrationDate: "2024-12-15",
  },
]

export function PatientRegistration() {
  const [patients, setPatients] = useState<Patient[]>(mockPatients)
  const [searchTerm, setSearchTerm] = useState("")
  const [showRegistrationForm, setShowRegistrationForm] = useState(false)
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)

  const filteredPatients = patients.filter(
    (patient) =>
      patient.firstName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.lastName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.phone.includes(searchTerm),
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
      case "inactive":
        return "bg-red-100 text-red-800 hover:bg-red-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
  }

  const calculateAge = (dateOfBirth: string) => {
    const today = new Date()
    const birthDate = new Date(dateOfBirth)
    let age = today.getFullYear() - birthDate.getFullYear()
    const monthDiff = today.getMonth() - birthDate.getMonth()
    if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < birthDate.getDate())) {
      age--
    }
    return age
  }

  if (showRegistrationForm) {
    return (
      <div className="space-y-6">
        <div className="flex items-center justify-between">
          <Button variant="outline" onClick={() => setShowRegistrationForm(false)}>
            ← Back to Patient List
          </Button>
        </div>
        <PatientRegistrationForm onClose={() => setShowRegistrationForm(false)} />
      </div>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Patient Registration</h2>
          <p className="text-muted-foreground">Register new patients and manage existing records</p>
        </div>
        <Button onClick={() => setShowRegistrationForm(true)}>
          <UserPlus className="mr-2 h-4 w-4" />
          Register New Patient
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{patients.length}</div>
            <p className="text-xs text-muted-foreground">Registered patients</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Active Patients</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{patients.filter((p) => p.status === "active").length}</div>
            <p className="text-xs text-muted-foreground">Currently active</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">New Registrations</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {
                patients.filter((p) => new Date(p.registrationDate) >= new Date(Date.now() - 30 * 24 * 60 * 60 * 1000))
                  .length
              }
            </div>
            <p className="text-xs text-muted-foreground">Last 30 days</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending Reviews</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{patients.filter((p) => p.status === "pending").length}</div>
            <p className="text-xs text-muted-foreground">Awaiting approval</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Patient Records ({filteredPatients.length})</CardTitle>
              <CardDescription>Manage patient information and records</CardDescription>
            </div>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input
                placeholder="Search patients..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="pl-10 w-64"
              />
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient</TableHead>
                <TableHead>Contact</TableHead>
                <TableHead>Age & Gender</TableHead>
                <TableHead>Insurance</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Last Visit</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredPatients.map((patient) => (
                <TableRow key={patient.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">
                        {patient.firstName} {patient.lastName}
                      </p>
                      <p className="text-sm text-muted-foreground">ID: {patient.id}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      <div className="flex items-center text-sm">
                        <Phone className="mr-1 h-3 w-3 text-muted-foreground" />
                        {patient.phone}
                      </div>
                      <div className="flex items-center text-sm">
                        <Mail className="mr-1 h-3 w-3 text-muted-foreground" />
                        {patient.email}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium">{calculateAge(patient.dateOfBirth)} years</p>
                      <p className="text-xs text-muted-foreground capitalize">{patient.gender}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium">{patient.insurance.provider}</p>
                      <p className="text-xs text-muted-foreground">{patient.insurance.policyNumber}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(patient.status)}>
                      {patient.status.charAt(0).toUpperCase() + patient.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center text-sm">
                      <Calendar className="mr-1 h-3 w-3 text-muted-foreground" />
                      {patient.lastVisit ? new Date(patient.lastVisit).toLocaleDateString() : "Never"}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => setSelectedPatient(patient)}>
                        <Eye className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Edit className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      {selectedPatient && <PatientDetailsModal patient={selectedPatient} onClose={() => setSelectedPatient(null)} />}
    </div>
  )
}

function PatientRegistrationForm({ onClose }: { onClose: () => void }) {
  return (
    <Card className="max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle>New Patient Registration</CardTitle>
        <CardDescription>Enter patient information to create a new record</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="firstName">First Name</Label>
              <Input id="firstName" placeholder="Enter first name" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="lastName">Last Name</Label>
              <Input id="lastName" placeholder="Enter last name" />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="dateOfBirth">Date of Birth</Label>
              <Input id="dateOfBirth" type="date" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="gender">Gender</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select gender" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="male">Male</SelectItem>
                  <SelectItem value="female">Female</SelectItem>
                  <SelectItem value="other">Other</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="phone">Phone Number</Label>
              <Input id="phone" placeholder="(555) 123-4567" />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email Address</Label>
            <Input id="email" type="email" placeholder="patient@email.com" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="address">Address</Label>
            <Input id="address" placeholder="Street address" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label htmlFor="city">City</Label>
              <Input id="city" placeholder="City" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="state">State</Label>
              <Select>
                <SelectTrigger>
                  <SelectValue placeholder="Select state" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="ca">California</SelectItem>
                  <SelectItem value="ny">New York</SelectItem>
                  <SelectItem value="tx">Texas</SelectItem>
                </SelectContent>
              </Select>
            </div>
            <div className="space-y-2">
              <Label htmlFor="zipCode">ZIP Code</Label>
              <Input id="zipCode" placeholder="90210" />
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Emergency Contact</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="emergencyName">Contact Name</Label>
                <Input id="emergencyName" placeholder="Emergency contact name" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="relationship">Relationship</Label>
                <Input id="relationship" placeholder="Spouse, Parent, etc." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="emergencyPhone">Phone Number</Label>
                <Input id="emergencyPhone" placeholder="(555) 987-6543" />
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Insurance Information</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="space-y-2">
                <Label htmlFor="insuranceProvider">Insurance Provider</Label>
                <Input id="insuranceProvider" placeholder="Blue Cross, Aetna, etc." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="policyNumber">Policy Number</Label>
                <Input id="policyNumber" placeholder="Policy number" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="groupNumber">Group Number (Optional)</Label>
                <Input id="groupNumber" placeholder="Group number" />
              </div>
            </div>
          </div>

          <div className="border-t pt-6">
            <h3 className="text-lg font-semibold mb-4">Medical Information</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="medicalHistory">Medical History</Label>
                <Textarea id="medicalHistory" placeholder="List any previous medical conditions..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="allergies">Allergies</Label>
                <Textarea id="allergies" placeholder="List any known allergies..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="medications">Current Medications</Label>
                <Textarea id="medications" placeholder="List current medications..." />
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-2 pt-6">
            <Button variant="outline" onClick={onClose}>
              Cancel
            </Button>
            <Button onClick={onClose}>Register Patient</Button>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}

function PatientDetailsModal({ patient, onClose }: { patient: Patient; onClose: () => void }) {
  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
      <Card className="max-w-4xl w-full max-h-[90vh] overflow-y-auto">
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>
                {patient.firstName} {patient.lastName}
              </CardTitle>
              <CardDescription>Patient ID: {patient.id}</CardDescription>
            </div>
            <Button variant="outline" onClick={onClose}>
              Close
            </Button>
          </div>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Personal Information</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-medium">Age:</span>{" "}
                    {new Date().getFullYear() - new Date(patient.dateOfBirth).getFullYear()} years
                  </p>
                  <p>
                    <span className="font-medium">Gender:</span> {patient.gender}
                  </p>
                  <p>
                    <span className="font-medium">Phone:</span> {patient.phone}
                  </p>
                  <p>
                    <span className="font-medium">Email:</span> {patient.email}
                  </p>
                  <p>
                    <span className="font-medium">Address:</span> {patient.address}, {patient.city}, {patient.state}{" "}
                    {patient.zipCode}
                  </p>
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Emergency Contact</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-medium">Name:</span> {patient.emergencyContact.name}
                  </p>
                  <p>
                    <span className="font-medium">Relationship:</span> {patient.emergencyContact.relationship}
                  </p>
                  <p>
                    <span className="font-medium">Phone:</span> {patient.emergencyContact.phone}
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-4">
              <div>
                <h3 className="font-semibold mb-2">Insurance Information</h3>
                <div className="space-y-2 text-sm">
                  <p>
                    <span className="font-medium">Provider:</span> {patient.insurance.provider}
                  </p>
                  <p>
                    <span className="font-medium">Policy Number:</span> {patient.insurance.policyNumber}
                  </p>
                  {patient.insurance.groupNumber && (
                    <p>
                      <span className="font-medium">Group Number:</span> {patient.insurance.groupNumber}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <h3 className="font-semibold mb-2">Medical Information</h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="font-medium">Medical History:</span>
                    <div className="mt-1">
                      {patient.medicalHistory.length > 0 ? (
                        patient.medicalHistory.map((condition, index) => (
                          <Badge key={index} variant="outline" className="mr-1 mb-1">
                            {condition}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-muted-foreground">None reported</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Allergies:</span>
                    <div className="mt-1">
                      {patient.allergies.length > 0 ? (
                        patient.allergies.map((allergy, index) => (
                          <Badge key={index} variant="destructive" className="mr-1 mb-1">
                            {allergy}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-muted-foreground">None reported</span>
                      )}
                    </div>
                  </div>
                  <div>
                    <span className="font-medium">Current Medications:</span>
                    <div className="mt-1">
                      {patient.medications.length > 0 ? (
                        patient.medications.map((medication, index) => (
                          <Badge key={index} variant="secondary" className="mr-1 mb-1">
                            {medication}
                          </Badge>
                        ))
                      ) : (
                        <span className="text-muted-foreground">None reported</span>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
