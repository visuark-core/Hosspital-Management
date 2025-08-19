"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, Plus, Wrench, MapPin, Calendar } from "lucide-react"
import type { HospitalResource } from "@/types/manager"

const mockResources: HospitalResource[] = [
  {
    id: "res-1",
    name: "ICU Bed 101",
    type: "bed",
    department: "ICU",
    status: "occupied",
    location: "Floor 2, Room 101",
    lastMaintenance: "2024-11-15",
    nextMaintenance: "2025-02-15",
  },
  {
    id: "res-2",
    name: "X-Ray Machine A",
    type: "equipment",
    department: "Radiology",
    status: "available",
    location: "Radiology Wing, Room A",
    lastMaintenance: "2024-10-20",
    nextMaintenance: "2025-01-20",
  },
  {
    id: "res-3",
    name: "Operating Room 3",
    type: "room",
    department: "Surgery",
    status: "maintenance",
    location: "Floor 3, OR-3",
    lastMaintenance: "2024-12-10",
    nextMaintenance: "2025-03-10",
  },
  {
    id: "res-4",
    name: "Ambulance Unit 2",
    type: "vehicle",
    department: "Emergency",
    status: "available",
    location: "Parking Bay 2",
    lastMaintenance: "2024-11-30",
    nextMaintenance: "2025-02-28",
  },
  {
    id: "res-5",
    name: "Emergency Bed 15",
    type: "bed",
    department: "Emergency",
    status: "available",
    location: "Emergency Ward, Bay 15",
    lastMaintenance: "2024-12-01",
    nextMaintenance: "2025-03-01",
  },
  {
    id: "res-6",
    name: "MRI Scanner",
    type: "equipment",
    department: "Radiology",
    status: "out-of-order",
    location: "Radiology Wing, Room B",
    lastMaintenance: "2024-09-15",
    nextMaintenance: "2024-12-20",
  },
]

export function ResourceManagement() {
  const [resources, setResources] = useState<HospitalResource[]>(mockResources)
  const [searchTerm, setSearchTerm] = useState("")
  const [typeFilter, setTypeFilter] = useState<string>("all")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredResources = resources.filter((resource) => {
    const matchesSearch =
      resource.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      resource.department.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesType = typeFilter === "all" || resource.type === typeFilter
    const matchesStatus = statusFilter === "all" || resource.status === statusFilter

    return matchesSearch && matchesType && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "available":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      case "occupied":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200"
      case "maintenance":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
      case "out-of-order":
        return "bg-red-100 text-red-800 hover:bg-red-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
  }

  const getTypeColor = (type: string) => {
    switch (type) {
      case "bed":
        return "bg-blue-100 text-blue-800"
      case "equipment":
        return "bg-green-100 text-green-800"
      case "room":
        return "bg-purple-100 text-purple-800"
      case "vehicle":
        return "bg-orange-100 text-orange-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString()
  }

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Resource Management</h2>
          <p className="text-muted-foreground">Manage hospital resources and equipment</p>
        </div>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Add Resource
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Resources</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{resources.length}</div>
            <p className="text-xs text-muted-foreground">All resources</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Available</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{resources.filter((r) => r.status === "available").length}</div>
            <p className="text-xs text-muted-foreground">Ready for use</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">In Use</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">{resources.filter((r) => r.status === "occupied").length}</div>
            <p className="text-xs text-muted-foreground">Currently occupied</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Maintenance</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">
              {resources.filter((r) => r.status === "maintenance" || r.status === "out-of-order").length}
            </div>
            <p className="text-xs text-muted-foreground">Needs attention</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Resources ({filteredResources.length})</CardTitle>
              <CardDescription>Monitor and manage all hospital resources</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search resources..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Type" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="bed">Beds</SelectItem>
                  <SelectItem value="equipment">Equipment</SelectItem>
                  <SelectItem value="room">Rooms</SelectItem>
                  <SelectItem value="vehicle">Vehicles</SelectItem>
                </SelectContent>
              </Select>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-32">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="available">Available</SelectItem>
                  <SelectItem value="occupied">Occupied</SelectItem>
                  <SelectItem value="maintenance">Maintenance</SelectItem>
                  <SelectItem value="out-of-order">Out of Order</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Resource</TableHead>
                <TableHead>Type & Department</TableHead>
                <TableHead>Location</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Maintenance</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredResources.map((resource) => (
                <TableRow key={resource.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{resource.name}</p>
                      <p className="text-sm text-muted-foreground">{resource.department}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getTypeColor(resource.type)}>{resource.type.toUpperCase()}</Badge>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <MapPin className="mr-2 h-4 w-4 text-muted-foreground" />
                      <span className="text-sm">{resource.location}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(resource.status)}>
                      {resource.status.replace("-", " ").toUpperCase()}
                    </Badge>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm">Last: {formatDate(resource.lastMaintenance!)}</p>
                      <p className="text-xs text-muted-foreground">Next: {formatDate(resource.nextMaintenance!)}</p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <Wrench className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <Calendar className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="sm">
                        <MapPin className="h-4 w-4" />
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
            <CardTitle>Resource Utilization</CardTitle>
            <CardDescription>Usage statistics by department</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(
                resources.reduce(
                  (acc, resource) => {
                    if (!acc[resource.department]) {
                      acc[resource.department] = { total: 0, available: 0, occupied: 0 }
                    }
                    acc[resource.department].total++
                    if (resource.status === "available") acc[resource.department].available++
                    if (resource.status === "occupied") acc[resource.department].occupied++
                    return acc
                  },
                  {} as Record<string, { total: number; available: number; occupied: number }>,
                ),
              ).map(([department, stats]) => (
                <div key={department} className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">{department}</span>
                    <span className="text-sm text-muted-foreground">
                      {stats.occupied}/{stats.total} in use
                    </span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div
                      className="bg-primary h-2 rounded-full"
                      style={{ width: `${(stats.occupied / stats.total) * 100}%` }}
                    ></div>
                  </div>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Maintenance Schedule</CardTitle>
            <CardDescription>Upcoming maintenance activities</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {resources
                .filter((r) => r.nextMaintenance)
                .sort((a, b) => new Date(a.nextMaintenance!).getTime() - new Date(b.nextMaintenance!).getTime())
                .slice(0, 5)
                .map((resource) => (
                  <div key={resource.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div>
                      <p className="font-medium text-sm">{resource.name}</p>
                      <p className="text-xs text-muted-foreground">{resource.department}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-sm font-medium">{formatDate(resource.nextMaintenance!)}</p>
                      <Badge variant="outline" className="text-xs">
                        {resource.type}
                      </Badge>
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
