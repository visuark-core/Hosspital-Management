"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Clock, User, Stethoscope } from "lucide-react"
import type { Consultation, Patient } from "@/types/doctor"

const mockConsultations: Consultation[] = [
  {
    id: "1",
    appointmentId: "apt-1",
    patientId: "pat-1",
    doctorId: "doc-1",
    date: "2024-01-18",
    startTime: "09:00",
    status: "waiting",
    chiefComplaint: "Chest pain and shortness of breath",
    presentIllness: "Patient reports chest pain for 2 days",
    vitals: {
      bloodPressure: "140/90",
      heartRate: 85,
      temperature: 98.6,
      respiratoryRate: 18,
      oxygenSaturation: 98,
      weight: 75,
    },
    examination: "",
    diagnosis: "",
    treatment: "",
    prescriptions: [],
    followUpInstructions: "",
  },
  {
    id: "2",
    appointmentId: "apt-2",
    patientId: "pat-2",
    doctorId: "doc-1",
    date: "2024-01-18",
    startTime: "10:30",
    status: "in-progress",
    chiefComplaint: "Diabetes follow-up",
    presentIllness: "Regular diabetes monitoring visit",
    vitals: {
      bloodPressure: "130/80",
      heartRate: 72,
      temperature: 98.4,
      respiratoryRate: 16,
      oxygenSaturation: 99,
      weight: 68,
    },
    examination: "Patient appears well, no acute distress",
    diagnosis: "Type 2 Diabetes Mellitus - well controlled",
    treatment: "Continue current medication regimen",
    prescriptions: [],
    followUpInstructions: "Continue monitoring blood glucose",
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
    allergies: ["Penicillin"],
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
    allergies: [],
    currentMedications: [],
    bloodType: "A+",
    insuranceInfo: {
      provider: "Aetna",
      policyNumber: "AET987654321",
      groupNumber: "GRP002",
    },
  },
]

export default function PatientConsultations() {
  const [consultations, setConsultations] = useState<Consultation[]>(mockConsultations)
  const [selectedConsultation, setSelectedConsultation] = useState<Consultation | null>(null)
  const [activeTab, setActiveTab] = useState("waiting")

  const getStatusColor = (status: string) => {
    switch (status) {
      case "waiting":
        return "bg-yellow-100 text-yellow-800"
      case "in-progress":
        return "bg-blue-100 text-blue-800"
      case "completed":
        return "bg-green-100 text-green-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const startConsultation = (consultationId: string) => {
    setConsultations((prev) =>
      prev.map((c) => (c.id === consultationId ? { ...c, status: "in-progress" as const } : c)),
    )
  }

  const completeConsultation = (consultationId: string) => {
    setConsultations((prev) =>
      prev.map((c) =>
        c.id === consultationId ? { ...c, status: "completed" as const, endTime: new Date().toLocaleTimeString() } : c,
      ),
    )
  }

  const updateConsultation = (consultationId: string, updates: Partial<Consultation>) => {
    setConsultations((prev) => prev.map((c) => (c.id === consultationId ? { ...c, ...updates } : c)))
  }

  const getPatientInfo = (patientId: string) => {
    return mockPatients.find((p) => p.id === patientId)
  }

  const filteredConsultations = consultations.filter((c) => {
    if (activeTab === "waiting") return c.status === "waiting"
    if (activeTab === "in-progress") return c.status === "in-progress"
    if (activeTab === "completed") return c.status === "completed"
    return true
  })

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-900">Patient Consultations</h2>
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-gray-500" />
          <span className="text-sm text-gray-600">
            {new Date().toLocaleDateString()} - {new Date().toLocaleTimeString()}
          </span>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full grid-cols-4">
          <TabsTrigger value="waiting">
            Waiting ({consultations.filter((c) => c.status === "waiting").length})
          </TabsTrigger>
          <TabsTrigger value="in-progress">
            In Progress ({consultations.filter((c) => c.status === "in-progress").length})
          </TabsTrigger>
          <TabsTrigger value="completed">
            Completed ({consultations.filter((c) => c.status === "completed").length})
          </TabsTrigger>
          <TabsTrigger value="all">All ({consultations.length})</TabsTrigger>
        </TabsList>

        <TabsContent value={activeTab} className="space-y-4">
          <div className="grid gap-4 md:grid-cols-2">
            {/* Consultation List */}
            <div className="space-y-4">
              {filteredConsultations.map((consultation) => {
                const patient = getPatientInfo(consultation.patientId)
                return (
                  <Card
                    key={consultation.id}
                    className="cursor-pointer hover:shadow-md transition-shadow"
                    onClick={() => setSelectedConsultation(consultation)}
                  >
                    <CardHeader className="pb-3">
                      <div className="flex items-center justify-between">
                        <CardTitle className="text-lg">{patient?.name}</CardTitle>
                        <Badge className={getStatusColor(consultation.status)}>
                          {consultation.status.replace("-", " ")}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-4 text-sm text-gray-600">
                        <span className="flex items-center gap-1">
                          <Clock className="h-4 w-4" />
                          {consultation.startTime}
                        </span>
                        <span className="flex items-center gap-1">
                          <User className="h-4 w-4" />
                          {patient?.age}y, {patient?.gender}
                        </span>
                      </div>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-gray-700 mb-3">{consultation.chiefComplaint}</p>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2 text-sm text-gray-600">
                          <Stethoscope className="h-4 w-4" />
                          <span>BP: {consultation.vitals.bloodPressure}</span>
                          <span>HR: {consultation.vitals.heartRate}</span>
                        </div>
                        {consultation.status === "waiting" && (
                          <Button
                            size="sm"
                            onClick={(e) => {
                              e.stopPropagation()
                              startConsultation(consultation.id)
                            }}
                          >
                            Start
                          </Button>
                        )}
                      </div>
                    </CardContent>
                  </Card>
                )
              })}
            </div>

            {/* Consultation Details */}
            {selectedConsultation && (
              <Card className="h-fit">
                <CardHeader>
                  <CardTitle className="flex items-center justify-between">
                    Consultation Details
                    {selectedConsultation.status === "in-progress" && (
                      <Button onClick={() => completeConsultation(selectedConsultation.id)}>Complete</Button>
                    )}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid gap-4">
                    <div>
                      <Label htmlFor="examination">Physical Examination</Label>
                      <Textarea
                        id="examination"
                        value={selectedConsultation.examination}
                        onChange={(e) => updateConsultation(selectedConsultation.id, { examination: e.target.value })}
                        placeholder="Document physical examination findings..."
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="diagnosis">Diagnosis</Label>
                      <Textarea
                        id="diagnosis"
                        value={selectedConsultation.diagnosis}
                        onChange={(e) => updateConsultation(selectedConsultation.id, { diagnosis: e.target.value })}
                        placeholder="Enter diagnosis..."
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="treatment">Treatment Plan</Label>
                      <Textarea
                        id="treatment"
                        value={selectedConsultation.treatment}
                        onChange={(e) => updateConsultation(selectedConsultation.id, { treatment: e.target.value })}
                        placeholder="Describe treatment plan..."
                        className="mt-1"
                      />
                    </div>

                    <div>
                      <Label htmlFor="followup">Follow-up Instructions</Label>
                      <Textarea
                        id="followup"
                        value={selectedConsultation.followUpInstructions}
                        onChange={(e) =>
                          updateConsultation(selectedConsultation.id, { followUpInstructions: e.target.value })
                        }
                        placeholder="Enter follow-up instructions..."
                        className="mt-1"
                      />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <Label htmlFor="followupDate">Follow-up Date</Label>
                        <Input
                          id="followupDate"
                          type="date"
                          value={selectedConsultation.followUpDate || ""}
                          onChange={(e) =>
                            updateConsultation(selectedConsultation.id, { followUpDate: e.target.value })
                          }
                          className="mt-1"
                        />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
