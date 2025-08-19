"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Search, FileText, Calendar, User, AlertTriangle, Pill, Activity } from "lucide-react"
import type { MedicalRecord, Patient } from "@/types/doctor"

const mockMedicalRecords: MedicalRecord[] = [
  {
    id: "1",
    patientId: "pat-1",
    date: "2024-01-15",
    doctorId: "doc-1",
    doctorName: "Dr. Sarah Johnson",
    type: "consultation",
    chiefComplaint: "Chest pain",
    symptoms: ["chest pain", "shortness of breath", "fatigue"],
    diagnosis: "Angina pectoris",
    treatment: "Prescribed nitroglycerin, lifestyle modifications",
    prescriptions: [
      {
        id: "rx-1",
        patientId: "pat-1",
        doctorId: "doc-1",
        medication: "Nitroglycerin",
        dosage: "0.4mg",
        frequency: "As needed",
        duration: "30 days",
        instructions: "Take under tongue for chest pain",
        dateIssued: "2024-01-15",
        refillsRemaining: 2,
        status: "active",
      },
    ],
    notes: "Patient advised to reduce stress and follow up in 2 weeks",
    vitals: {
      bloodPressure: "140/90",
      heartRate: 85,
      temperature: 98.6,
      weight: 75,
      height: 175,
    },
    followUpRequired: true,
    followUpDate: "2024-01-29",
  },
  {
    id: "2",
    patientId: "pat-2",
    date: "2024-01-10",
    doctorId: "doc-1",
    doctorName: "Dr. Sarah Johnson",
    type: "follow-up",
    chiefComplaint: "Diabetes management",
    symptoms: ["increased thirst", "frequent urination"],
    diagnosis: "Type 2 Diabetes Mellitus",
    treatment: "Adjusted metformin dosage, dietary counseling",
    prescriptions: [
      {
        id: "rx-2",
        patientId: "pat-2",
        doctorId: "doc-1",
        medication: "Metformin",
        dosage: "1000mg",
        frequency: "Twice daily",
        duration: "90 days",
        instructions: "Take with meals",
        dateIssued: "2024-01-10",
        refillsRemaining: 3,
        status: "active",
      },
    ],
    notes: "HbA1c improved to 7.2%. Continue current regimen.",
    vitals: {
      bloodPressure: "130/80",
      heartRate: 72,
      temperature: 98.4,
      weight: 68,
      height: 162,
    },
    followUpRequired: true,
    followUpDate: "2024-04-10",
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
    medicalHistory: mockMedicalRecords.filter((r) => r.patientId === "pat-1"),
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
    medicalHistory: mockMedicalRecords.filter((r) => r.patientId === "pat-2"),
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

export default function MedicalRecords() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedPatient, setSelectedPatient] = useState<Patient | null>(null)
  const [selectedRecord, setSelectedRecord] = useState<MedicalRecord | null>(null)

  const filteredPatients = mockPatients.filter(
    (patient) =>
      patient.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      patient.email.toLowerCase().includes(searchTerm.toLowerCase()),
  )

  const getRecordTypeColor = (type: string) => {
    switch (type) {
      case "consultation":
        return "bg-blue-100 text-blue-800"
      case "diagnosis":
        return "bg-purple-100 text-purple-800"
      case "treatment":
        return "bg-green-100 text-green-800"
      case "follow-up":
        return "bg-orange-100 text-orange-800"
      case "emergency":
        return "bg-red-100 text-red-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-gray-900">Medical Records</h2>
        <div className="flex items-center gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 h-4 w-4" />
            <Input
              placeholder="Search patients..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10 w-64"
            />
          </div>
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Patient List */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <User className="h-5 w-5" />
              Patients ({filteredPatients.length})
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {filteredPatients.map((patient) => (
              <div
                key={patient.id}
                className={`p-3 rounded-lg border cursor-pointer transition-colors ${
                  selectedPatient?.id === patient.id ? "bg-emerald-50 border-emerald-200" : "hover:bg-gray-50"
                }`}
                onClick={() => setSelectedPatient(patient)}
              >
                <div className="flex items-center justify-between">
                  <div>
                    <p className="font-medium text-gray-900">{patient.name}</p>
                    <p className="text-sm text-gray-600">
                      {patient.age}y, {patient.gender}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-sm text-gray-600">{patient.medicalHistory.length} records</p>
                    {patient.allergies.length > 0 && (
                      <div className="flex items-center gap-1 text-red-600">
                        <AlertTriangle className="h-3 w-3" />
                        <span className="text-xs">Allergies</span>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Patient Details & Records */}
        {selectedPatient && (
          <div className="lg:col-span-2 space-y-6">
            {/* Patient Summary */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center justify-between">
                  {selectedPatient.name}
                  <Badge variant="outline">{selectedPatient.bloodType}</Badge>
                </CardTitle>
              </CardHeader>
              <CardContent>
                <Tabs defaultValue="overview">
                  <TabsList className="grid w-full grid-cols-3">
                    <TabsTrigger value="overview">Overview</TabsTrigger>
                    <TabsTrigger value="records">Records</TabsTrigger>
                    <TabsTrigger value="medications">Medications</TabsTrigger>
                  </TabsList>

                  <TabsContent value="overview" className="space-y-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Contact Information</h4>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p>{selectedPatient.phone}</p>
                          <p>{selectedPatient.email}</p>
                          <p>{selectedPatient.address}</p>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2">Emergency Contact</h4>
                        <div className="space-y-1 text-sm text-gray-600">
                          <p>{selectedPatient.emergencyContact.name}</p>
                          <p>{selectedPatient.emergencyContact.phone}</p>
                          <p>{selectedPatient.emergencyContact.relationship}</p>
                        </div>
                      </div>
                    </div>

                    {selectedPatient.allergies.length > 0 && (
                      <div>
                        <h4 className="font-medium text-gray-900 mb-2 flex items-center gap-2">
                          <AlertTriangle className="h-4 w-4 text-red-500" />
                          Allergies
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {selectedPatient.allergies.map((allergy, index) => (
                            <Badge key={index} variant="destructive">
                              {allergy}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </TabsContent>

                  <TabsContent value="records" className="space-y-4">
                    {selectedPatient.medicalHistory.map((record) => (
                      <Card
                        key={record.id}
                        className="cursor-pointer hover:shadow-md transition-shadow"
                        onClick={() => setSelectedRecord(record)}
                      >
                        <CardHeader className="pb-3">
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4" />
                              <span className="font-medium">{record.chiefComplaint}</span>
                            </div>
                            <Badge className={getRecordTypeColor(record.type)}>{record.type}</Badge>
                          </div>
                          <div className="flex items-center gap-4 text-sm text-gray-600">
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(record.date).toLocaleDateString()}
                            </span>
                            <span>Dr. {record.doctorName}</span>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-gray-700 mb-2">{record.diagnosis}</p>
                          <div className="flex items-center gap-4 text-xs text-gray-600">
                            <span className="flex items-center gap-1">
                              <Activity className="h-3 w-3" />
                              BP: {record.vitals.bloodPressure}
                            </span>
                            <span>HR: {record.vitals.heartRate}</span>
                            <span>Temp: {record.vitals.temperature}°F</span>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </TabsContent>

                  <TabsContent value="medications" className="space-y-4">
                    {selectedPatient.medicalHistory
                      .flatMap((record) => record.prescriptions)
                      .filter((prescription) => prescription.status === "active")
                      .map((prescription) => (
                        <Card key={prescription.id}>
                          <CardContent className="pt-4">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <Pill className="h-5 w-5 text-emerald-600" />
                                <div>
                                  <p className="font-medium">{prescription.medication}</p>
                                  <p className="text-sm text-gray-600">
                                    {prescription.dosage} - {prescription.frequency}
                                  </p>
                                </div>
                              </div>
                              <Badge className="bg-green-100 text-green-800">
                                {prescription.refillsRemaining} refills left
                              </Badge>
                            </div>
                            <p className="text-sm text-gray-600 mt-2">{prescription.instructions}</p>
                          </CardContent>
                        </Card>
                      ))}
                  </TabsContent>
                </Tabs>
              </CardContent>
            </Card>

            {/* Selected Record Details */}
            {selectedRecord && (
              <Card>
                <CardHeader>
                  <CardTitle>Record Details - {new Date(selectedRecord.date).toLocaleDateString()}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Chief Complaint</h4>
                      <p className="text-sm text-gray-700">{selectedRecord.chiefComplaint}</p>
                    </div>
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Diagnosis</h4>
                      <p className="text-sm text-gray-700">{selectedRecord.diagnosis}</p>
                    </div>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Treatment</h4>
                    <p className="text-sm text-gray-700">{selectedRecord.treatment}</p>
                  </div>

                  <div>
                    <h4 className="font-medium text-gray-900 mb-2">Vital Signs</h4>
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div>
                        <span className="text-gray-600">Blood Pressure:</span>
                        <p className="font-medium">{selectedRecord.vitals.bloodPressure}</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Heart Rate:</span>
                        <p className="font-medium">{selectedRecord.vitals.heartRate} bpm</p>
                      </div>
                      <div>
                        <span className="text-gray-600">Temperature:</span>
                        <p className="font-medium">{selectedRecord.vitals.temperature}°F</p>
                      </div>
                    </div>
                  </div>

                  {selectedRecord.notes && (
                    <div>
                      <h4 className="font-medium text-gray-900 mb-2">Notes</h4>
                      <p className="text-sm text-gray-700">{selectedRecord.notes}</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
