"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Users, Plus, Edit, Calendar, AlertCircle, Heart, Pill } from "lucide-react"
import type { FamilyMember } from "@/types/patient"

const mockFamilyMembers: FamilyMember[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    relationship: "Spouse",
    dateOfBirth: "1985-03-15",
    gender: "female",
    medicalHistory: ["Hypertension", "Diabetes Type 2"],
    allergies: ["Penicillin"],
    currentMedications: ["Metformin", "Lisinopril"],
  },
  {
    id: "2",
    name: "Emma Johnson",
    relationship: "Daughter",
    dateOfBirth: "2010-07-22",
    gender: "female",
    medicalHistory: ["Asthma"],
    allergies: ["Peanuts", "Shellfish"],
    currentMedications: ["Albuterol Inhaler"],
  },
  {
    id: "3",
    name: "Michael Johnson",
    relationship: "Son",
    dateOfBirth: "2012-11-08",
    gender: "male",
    medicalHistory: [],
    allergies: [],
    currentMedications: [],
  },
]

export function FamilyManagement() {
  const [familyMembers, setFamilyMembers] = useState<FamilyMember[]>(mockFamilyMembers)
  const [showAddForm, setShowAddForm] = useState(false)
  const [selectedMember, setSelectedMember] = useState<FamilyMember | null>(null)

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

  const getRelationshipColor = (relationship: string) => {
    switch (relationship.toLowerCase()) {
      case "spouse":
        return "default"
      case "child":
      case "son":
      case "daughter":
        return "secondary"
      case "parent":
      case "mother":
      case "father":
        return "outline"
      default:
        return "default"
    }
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-foreground">Family Management</h2>
        <Button onClick={() => setShowAddForm(true)} className="bg-primary hover:bg-primary/90">
          <Plus className="h-4 w-4 mr-2" />
          Add Family Member
        </Button>
      </div>

      {/* Family Overview */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Total Members</CardTitle>
            <Users className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">{familyMembers.length}</div>
            <p className="text-xs text-muted-foreground">Including yourself</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Active Medications</CardTitle>
            <Pill className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {familyMembers.reduce((total, member) => total + member.currentMedications.length, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Across all members</p>
          </CardContent>
        </Card>

        <Card className="border-border">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">Known Allergies</CardTitle>
            <AlertCircle className="h-4 w-4 text-destructive" />
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-foreground">
              {familyMembers.reduce((total, member) => total + member.allergies.length, 0)}
            </div>
            <p className="text-xs text-muted-foreground">Total allergies tracked</p>
          </CardContent>
        </Card>
      </div>

      {/* Family Members List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {familyMembers.map((member) => (
          <Card key={member.id} className="border-border">
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-foreground">{member.name}</CardTitle>
                  <div className="flex items-center gap-2 mt-1">
                    <Badge variant={getRelationshipColor(member.relationship) as any}>{member.relationship}</Badge>
                    <span className="text-sm text-muted-foreground">Age {calculateAge(member.dateOfBirth)}</span>
                  </div>
                </div>
                <Button variant="outline" size="sm" onClick={() => setSelectedMember(member)}>
                  <Edit className="h-4 w-4" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {/* Medical History */}
              {member.medicalHistory.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Heart className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">Medical History</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {member.medicalHistory.map((condition, index) => (
                      <Badge key={index} variant="outline" className="text-xs">
                        {condition}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Allergies */}
              {member.allergies.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <AlertCircle className="h-4 w-4 text-destructive" />
                    <span className="text-sm font-medium text-foreground">Allergies</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {member.allergies.map((allergy, index) => (
                      <Badge key={index} variant="destructive" className="text-xs">
                        {allergy}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Current Medications */}
              {member.currentMedications.length > 0 && (
                <div>
                  <div className="flex items-center gap-2 mb-2">
                    <Pill className="h-4 w-4 text-primary" />
                    <span className="text-sm font-medium text-foreground">Current Medications</span>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {member.currentMedications.map((medication, index) => (
                      <Badge key={index} variant="secondary" className="text-xs">
                        {medication}
                      </Badge>
                    ))}
                  </div>
                </div>
              )}

              {/* Quick Actions */}
              <div className="flex gap-2 pt-2">
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  <Calendar className="h-4 w-4 mr-2" />
                  Book Appointment
                </Button>
                <Button variant="outline" size="sm" className="flex-1 bg-transparent">
                  <Heart className="h-4 w-4 mr-2" />
                  View Records
                </Button>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Add Family Member Form */}
      {showAddForm && (
        <Card className="border-border">
          <CardHeader>
            <CardTitle className="text-foreground">Add Family Member</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Full Name</Label>
                <Input id="name" placeholder="Enter full name" />
              </div>

              <div className="space-y-2">
                <Label htmlFor="relationship">Relationship</Label>
                <Select>
                  <SelectTrigger>
                    <SelectValue placeholder="Select relationship" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="spouse">Spouse</SelectItem>
                    <SelectItem value="child">Child</SelectItem>
                    <SelectItem value="parent">Parent</SelectItem>
                    <SelectItem value="sibling">Sibling</SelectItem>
                    <SelectItem value="other">Other</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-2">
                <Label htmlFor="dob">Date of Birth</Label>
                <Input id="dob" type="date" />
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
            </div>

            <div className="space-y-2">
              <Label htmlFor="allergies">Known Allergies</Label>
              <Input id="allergies" placeholder="Enter allergies separated by commas" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="medications">Current Medications</Label>
              <Input id="medications" placeholder="Enter medications separated by commas" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="medical-history">Medical History</Label>
              <Textarea id="medical-history" placeholder="Enter relevant medical history" />
            </div>

            <div className="flex gap-2">
              <Button className="bg-primary hover:bg-primary/90">Add Family Member</Button>
              <Button variant="outline" onClick={() => setShowAddForm(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
