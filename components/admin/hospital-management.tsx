"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Plus, Search, Edit, Eye, MapPin, Phone, Mail } from "lucide-react"
import type { Hospital } from "@/types/hospital"

const mockHospitals: Hospital[] = [
  {
    id: "hosp-1",
    name: "City General Hospital",
    address: "123 Main Street",
    city: "Downtown",
    state: "CA",
    zipCode: "90210",
    phone: "(555) 123-4567",
    email: "info@citygeneral.com",
    website: "www.citygeneral.com",
    managerId: "mgr-1",
    managerName: "John Manager",
    status: "active",
    departments: ["Emergency", "Cardiology", "Pediatrics", "Surgery"],
    bedCapacity: 300,
    currentOccupancy: 234,
    establishedDate: "1985-03-15",
    licenseNumber: "LIC-001-2024",
  },
  {
    id: "hosp-2",
    name: "Regional Medical Center",
    address: "456 Oak Avenue",
    city: "Suburbs",
    state: "CA",
    zipCode: "90211",
    phone: "(555) 987-6543",
    email: "contact@regionalmed.com",
    status: "pending",
    departments: ["Emergency", "Orthopedics", "Neurology"],
    bedCapacity: 150,
    currentOccupancy: 89,
    establishedDate: "2020-08-22",
    licenseNumber: "LIC-002-2024",
  },
  {
    id: "hosp-3",
    name: "Emergency Care Unit",
    address: "789 Pine Road",
    city: "North District",
    state: "CA",
    zipCode: "90212",
    phone: "(555) 456-7890",
    email: "admin@emergencycare.com",
    managerId: "mgr-2",
    managerName: "Sarah Manager",
    status: "active",
    departments: ["Emergency", "Trauma", "ICU"],
    bedCapacity: 100,
    currentOccupancy: 67,
    establishedDate: "2018-11-10",
    licenseNumber: "LIC-003-2024",
  },
]

export function HospitalManagement() {
  const [hospitals, setHospitals] = useState<Hospital[]>(mockHospitals)
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedHospital, setSelectedHospital] = useState<Hospital | null>(null)
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const filteredHospitals = hospitals.filter(
    (hospital) =>
      hospital.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      hospital.city.toLowerCase().includes(searchTerm.toLowerCase()),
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

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Hospital Management</h2>
          <p className="text-muted-foreground">Manage hospitals in the system</p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button>
              <Plus className="mr-2 h-4 w-4" />
              Add Hospital
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Add New Hospital</DialogTitle>
              <DialogDescription>Enter the hospital details to add it to the system.</DialogDescription>
            </DialogHeader>
            <AddHospitalForm onClose={() => setIsAddDialogOpen(false)} />
          </DialogContent>
        </Dialog>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Hospitals ({filteredHospitals.length})</CardTitle>
              <CardDescription>Manage and monitor all hospitals in the system</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search hospitals..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Hospital</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Manager</TableHead>
                <TableHead>Capacity</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredHospitals.map((hospital) => (
                <TableRow key={hospital.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{hospital.name}</p>
                      <div className="flex items-center text-sm text-muted-foreground mt-1">
                        <Phone className="mr-1 h-3 w-3" />
                        {hospital.phone}
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                      <div>
                        <p className="text-sm">
                          {hospital.city}, {hospital.state}
                        </p>
                        <p className="text-xs text-muted-foreground">{hospital.address}</p>
                      </div>
                    </div>
                  </TableCell>
                  <TableCell>
                    {hospital.managerName ? (
                      <div>
                        <p className="text-sm font-medium">{hospital.managerName}</p>
                        <Badge variant="outline" className="text-xs">
                          Assigned
                        </Badge>
                      </div>
                    ) : (
                      <Badge variant="secondary">No Manager</Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium">
                        {hospital.currentOccupancy}/{hospital.bedCapacity}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        {Math.round((hospital.currentOccupancy / hospital.bedCapacity) * 100)}% occupied
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(hospital.status)}>
                      {hospital.status.charAt(0).toUpperCase() + hospital.status.slice(1)}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm" onClick={() => setSelectedHospital(hospital)}>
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

      {selectedHospital && (
        <HospitalDetailsDialog hospital={selectedHospital} onClose={() => setSelectedHospital(null)} />
      )}
    </div>
  )
}

function AddHospitalForm({ onClose }: { onClose: () => void }) {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="name">Hospital Name</Label>
          <Input id="name" placeholder="Enter hospital name" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="license">License Number</Label>
          <Input id="license" placeholder="Enter license number" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="address">Address</Label>
        <Input id="address" placeholder="Enter street address" />
      </div>

      <div className="grid grid-cols-3 gap-4">
        <div className="space-y-2">
          <Label htmlFor="city">City</Label>
          <Input id="city" placeholder="Enter city" />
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
          <Label htmlFor="zip">ZIP Code</Label>
          <Input id="zip" placeholder="Enter ZIP code" />
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="phone">Phone</Label>
          <Input id="phone" placeholder="Enter phone number" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="email">Email</Label>
          <Input id="email" type="email" placeholder="Enter email address" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="website">Website (Optional)</Label>
        <Input id="website" placeholder="Enter website URL" />
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="capacity">Bed Capacity</Label>
          <Input id="capacity" type="number" placeholder="Enter bed capacity" />
        </div>
        <div className="space-y-2">
          <Label htmlFor="established">Established Date</Label>
          <Input id="established" type="date" />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="departments">Departments</Label>
        <Textarea id="departments" placeholder="Enter departments (comma-separated)" />
      </div>

      <div className="flex justify-end space-x-2 pt-4">
        <Button variant="outline" onClick={onClose}>
          Cancel
        </Button>
        <Button onClick={onClose}>Add Hospital</Button>
      </div>
    </div>
  )
}

function HospitalDetailsDialog({ hospital, onClose }: { hospital: Hospital; onClose: () => void }) {
  return (
    <Dialog open={true} onOpenChange={onClose}>
      <DialogContent className="max-w-3xl">
        <DialogHeader>
          <DialogTitle>{hospital.name}</DialogTitle>
          <DialogDescription>Hospital details and information</DialogDescription>
        </DialogHeader>
        <div className="space-y-6">
          <div className="grid grid-cols-2 gap-6">
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Contact Information</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center">
                  <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                  <div>
                    <p className="text-sm">{hospital.address}</p>
                    <p className="text-sm">
                      {hospital.city}, {hospital.state} {hospital.zipCode}
                    </p>
                  </div>
                </div>
                <div className="flex items-center">
                  <Phone className="mr-2 h-4 w-4 text-muted-foreground" />
                  <p className="text-sm">{hospital.phone}</p>
                </div>
                <div className="flex items-center">
                  <Mail className="mr-2 h-4 w-4 text-muted-foreground" />
                  <p className="text-sm">{hospital.email}</p>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Hospital Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div>
                  <p className="text-sm text-muted-foreground">Bed Capacity</p>
                  <p className="text-lg font-semibold">{hospital.bedCapacity}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Current Occupancy</p>
                  <p className="text-lg font-semibold">
                    {hospital.currentOccupancy} ({Math.round((hospital.currentOccupancy / hospital.bedCapacity) * 100)}
                    %)
                  </p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">License Number</p>
                  <p className="text-sm font-medium">{hospital.licenseNumber}</p>
                </div>
              </CardContent>
            </Card>
          </div>

          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Departments</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="flex flex-wrap gap-2">
                {hospital.departments.map((dept, index) => (
                  <Badge key={index} variant="outline">
                    {dept}
                  </Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>
      </DialogContent>
    </Dialog>
  )
}
