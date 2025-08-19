"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, Plus, Pill, Calendar, User, AlertCircle } from "lucide-react"
import type { Prescription, Patient } from "@/types/doctor"

const mockPrescriptions: Prescription[] = [
  {
    id: "1",
    patientId: "pat-1",
    doctorId: "doc-1",
    medication: "Lisinopril",
    dosage: "10mg",
    frequency: "Once daily",
    duration: "90 days",
    instructions: "Take in the morning with food",
    dateIssued: "2024-01-15",
    refillsRemaining: 2,
    status: "active",
  },
  {
    id: "2",
    patientId: "pat-1",
    doctorId: "doc-1",
    medication: "Metformin",
    dosage: "500mg",
    frequency: "Twice daily",
    duration: "90 days",
    instructions: "Take with meals to reduce stomach upset",
    dateIssued: "2024-01-10",
    refillsRemaining: 1,
    status: "active",
  },
  {
    id: "3",
    patientId: "pat-2",
    doctorId: "doc-1",
    medication: "Atorvastatin",
    dosage: "20mg",
    frequency: "Once daily",
    duration: "30 days",
    instructions: "Take in the evening",
    dateIssued: "2024-01-05",
    refillsRemaining: 0,
    status: "completed",
  },
]

const mockPatients: Patient[] = [
  {
    id: "pat-1",
    name: "John Smith",
    age: 45,
    gender: "male",
    phone: "+1-555-0101",
    email: "john.smith@email.com",
    address: "123 Main St, City, State 12345",
    emergencyContact: {
      name: "Jane Smith",
      phone: "+1-555-0102",
      relationship: "Spouse",
    },
    medicalHistory: [],
    allergies: ["Penicillin", "Shellfish"],
    currentMedications: [],
    bloodType: "O+",
    insuranceInfo: {
      provider: "Blue Cross",
      policyNumber: "BC123456789",
      groupNumber: "GRP001",
    },
  },
  {
    id: "pat-2",
    name: "Maria Garcia",
    age: 52,
    gender: "female",
    phone: "+1-555-0201",
    email: "maria.garcia@email.com",
    address: "456 Oak Ave, City, State 12345",
    emergencyContact: {
      name: "Carlos Garcia",
      phone: "+1-555-0202",
      relationship: "Husband",
    },
    medicalHistory: [],
    allergies: ["Latex"],
    currentMedications: [],
    bloodType: "A+",
    insuranceInfo: {
      provider: "Aetna",
      policyNumber: "AET987654321",
      groupNumber: "GRP002",
    },
  },
]

const commonMedications = [
  "Lisinopril",
  "Metformin",
  "Atorvastatin",
  "Amlodipine",
  "Omeprazole",
  "Levothyroxine",
  "Albuterol",
  "Hydrochlorothiazide",
  "Gabapentin",
  "Sertraline",
]

export default function PrescriptionManagement() {
  const [prescriptions, setPrescriptions] = useState<Prescription[]>(mockPrescriptions)
  const [searchTerm, setSearchTerm] = useState("")
  const [activeTab, setActiveTab] = useState("active")
  const [isNewPrescriptionOpen, setIsNewPrescriptionOpen] = useState(false)
  const [newPrescription, setNewPrescription] = useState<Partial<Prescription>>({
    medication: "",
    dosage: "",
    frequency: "",
    duration: "",
    instructions: "",
    refillsRemaining: 0,
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "active":
        return "bg-green-100 text-green-800"
      case "completed":
        return "bg-gray-100 text-gray-800"
      case "discontinued":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const getPatientInfo = (patientId: string) => {
    return mockPatients.find((p) => p.id === patientId)
  }

  const filteredPrescriptions = prescriptions.filter((prescription) => {
    const patient = getPatientInfo(prescription.patientId)
    const matchesSearch =
      patient?.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      prescription.medication.toLowerCase().includes(searchTerm.toLowerCase())

    if (activeTab === "active") return prescription.status === "active" && matchesSearch
    if (activeTab === "completed") return prescription.status === "completed" && matchesSearch
    if (activeTab === "discontinued") return prescription.status === "discontinued" && matchesSearch
    return matchesSearch
  })

  const handleCreatePrescription = () => {
    if (!newPrescription.patientId || !newPrescription.medication) return

    const prescription: Prescription = {
      id: Date.now().toString(),
      patientId: newPrescription.patientId!,
      doctorId: "doc-1",
      medication: newPrescription.medication!,
      dosage: newPrescription.dosage!,
      frequency: newPrescription.frequency!,
      duration: newPrescription.duration!,
      instructions: newPrescription.instructions!,
      dateIssued: new Date().toISOString().split("T")[0],
      refillsRemaining: newPrescription.refillsRemaining!,
      status: "active",
    }

    setPrescriptions((prev) => [prescription, ...prev])
    setNewPrescription({
      medication: "",
      dosage: "",
      frequency: "",
      duration: "",
      instructions: "",
      refillsRemaining: 0,
    })
    setIsNewPrescriptionOpen(false)
  }

  const discontinuePrescription = (prescriptionId: string) => {
    setPrescriptions((prev) =>
      prev.map((p) => (p.id === prescriptionId ? { ...p, status: "discontinued" as const } : p)),
    )
  }

  const renewPrescription = (prescriptionId: string) => {
    setPrescriptions((prev) =>
      prev.map((p) => (p.id === prescriptionId ? { ...p, refillsRemaining: p.refillsRemaining + 3 } : p)),
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-900">Prescription Management</h2>
        <Dialog open={isNewPrescriptionOpen} onOpenChange={setIsNewPrescriptionOpen}>
          <DialogTrigger asChild>
            <Button className="flex items-center gap-2">
              <Plus className="h-4 w-4" />
              New Prescription
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Create New Prescription</DialogTitle>
            </DialogHeader>
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="patient">Patient</Label>
                  <Select
                    value={newPrescription.patientId}
                    onValueChange={(value) => setNewPrescription((prev) => ({ ...prev, patientId: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select patient" />
                    </SelectTrigger>
                    <SelectContent>
                      {mockPatients.map((patient) => (
                        <SelectItem key={patient.id} value={patient.id}>
                          {patient.name} - {patient.age}y
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="medication">Medication</Label>
                  <Select
                    value={newPrescription.medication}
                    onValueChange={(value) => setNewPrescription((prev) => ({ ...prev, medication: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select medication" />
                    </SelectTrigger>
                    <SelectContent>
                      {commonMedications.map((med) => (
                        <SelectItem key={med} value={med}>
                          {med}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <Label htmlFor="dosage">Dosage</Label>
                  <Input
                    id="dosage"
                    value={newPrescription.dosage}
                    onChange={(e) => setNewPrescription((prev) => ({ ...prev, dosage: e.target.value }))}
                    placeholder="e.g., 10mg"
                  />
                </div>
                <div>
                  <Label htmlFor="frequency">Frequency</Label>
                  <Select
                    value={newPrescription.frequency}
                    onValueChange={(value) => setNewPrescription((prev) => ({ ...prev, frequency: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select frequency" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="Once daily">Once daily</SelectItem>
                      <SelectItem value="Twice daily">Twice daily</SelectItem>
                      <SelectItem value="Three times daily">Three times daily</SelectItem>
                      <SelectItem value="Four times daily">Four times daily</SelectItem>
                      <SelectItem value="As needed">As needed</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label htmlFor="duration">Duration</Label>
                  <Select
                    value={newPrescription.duration}
                    onValueChange={(value) => setNewPrescription((prev) => ({ ...prev, duration: value }))}
                  >
                    <SelectTrigger>
                      <SelectValue placeholder="Select duration" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="7 days">7 days</SelectItem>
                      <SelectItem value="14 days">14 days</SelectItem>
                      <SelectItem value="30 days">30 days</SelectItem>
                      <SelectItem value="60 days">60 days</SelectItem>
                      <SelectItem value="90 days">90 days</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>

              <div>
                <Label htmlFor="instructions">Instructions</Label>
                <Textarea
                  id="instructions"
                  value={newPrescription.instructions}
                  onChange={(e) => setNewPrescription((prev) => ({ ...prev, instructions: e.target.value }))}
                  placeholder="Special instructions for the patient..."
                />
              </div>

              <div>
                <Label htmlFor="refills">Number of Refills</Label>
                <Select
                  value={newPrescription.refillsRemaining?.toString()}
                  onValueChange={(value) =>
                    setNewPrescription((prev) => ({ ...prev, refillsRemaining: Number.parseInt(value) }))
                  }
                >
                  <SelectTrigger>
                    <SelectValue placeholder="Select refills" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="0">0 refills</SelectItem>
                    <SelectItem value="1">1 refill</SelectItem>
                    <SelectItem value="2">2 refills</SelectItem>
                    <SelectItem value="3">3 refills</SelectItem>
                    <SelectItem value="5">5 refills</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="flex justify-end gap-2">
                <Button variant="outline" onClick={() => setIsNewPrescriptionOpen(false)}>
                  Cancel
                </Button>
                <Button onClick={handleCreatePrescription}>Create Prescription</Button>
              </div>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      <div className="flex items-center gap-4">
        <div className="relative flex-1 max-w-md">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
          <Input
            placeholder="Search prescriptions or patients..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="pl-10"
          />
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="active">Active ({prescriptions.filter((p) => p.status === "active").length})</TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({prescriptions.filter((p) => p.status === "completed").length})
          </TabsTrigger>
          <TabsTrigger value="discontinued">
            Discontinued ({prescriptions.filter((p) => p.status === "discontinued").length})
          </TabsTrigger>
          <TabsTrigger value="all">All ({prescriptions.length})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          {filteredPrescriptions.map((prescription) => {
            const patient = getPatientInfo(prescription.patientId)
            return (
              <Card key={prescription.id}>
                <CardHeader className="pb-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Pill className="h-5 w-5 text-emerald-600" />
                      <div>
                        <CardTitle className="text-lg">{prescription.medication}</CardTitle>
                        <div className="flex items-center gap-4 text-sm text-gray-600">
                          <span className="flex items-center gap-1">
                            <User className="h-3 w-3" />
                            {patient?.name}
                          </span>
                          <span className="flex items-center gap-1">
                            <Calendar className="h-3 w-3" />
                            {new Date(prescription.dateIssued).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                    <Badge className={getStatusColor(prescription.status)}>{prescription.status}</Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
                    <div>
                      <p className="text-sm text-gray-600">Dosage</p>
                      <p className="font-medium">{prescription.dosage}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Frequency</p>
                      <p className="font-medium">{prescription.frequency}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Duration</p>
                      <p className="font-medium">{prescription.duration}</p>
                    </div>
                    <div>
                      <p className="text-sm text-gray-600">Refills Left</p>
                      <p className="font-medium">{prescription.refillsRemaining}</p>
                    </div>
                  </div>

                  {prescription.instructions && (
                    <div className="mb-4">
                      <p className="text-sm text-gray-600">Instructions</p>
                      <p className="text-sm">{prescription.instructions}</p>
                    </div>
                  )}

                  {patient?.allergies && patient.allergies.length > 0 && (
                    <div className="mb-4">
                      <div className="flex items-center gap-2 text-red-600">
                        <AlertCircle className="h-4 w-4" />
                        <span className="text-sm font-medium">Patient Allergies:</span>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {patient.allergies.map((allergy, index) => (
                          <Badge key={index} variant="destructive" className="text-xs">
                            {allergy}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="flex items-center gap-2">
                    {prescription.status === "active" && (
                      <>
                        <Button
                          size="sm"
                          variant="outline"
                          onClick={() => renewPrescription(prescription.id)}
                          disabled={prescription.refillsRemaining >= 5}
                        >
                          Add Refills
                        </Button>
                        <Button size="sm" variant="outline" onClick={() => discontinuePrescription(prescription.id)}>
                          Discontinue
                        </Button>
                      </>
                    )}
                  </div>
                </CardContent>
              </Card>
            )
          })}
        </TabsContent>
      </Tabs>
    </div>
  )
}
