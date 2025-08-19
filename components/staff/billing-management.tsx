"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Search, DollarSign, FileText, CreditCard, AlertCircle, CheckCircle } from "lucide-react"
import type { BillingRecord } from "@/types/staff"

const mockBillingRecords: BillingRecord[] = [
  {
    id: "bill-1",
    patientId: "pat-1",
    patientName: "John Smith",
    appointmentId: "apt-1",
    services: [
      { name: "Cardiology Consultation", code: "99213", amount: 200 },
      { name: "ECG", code: "93000", amount: 150 },
    ],
    totalAmount: 350,
    insuranceCovered: 280,
    patientOwes: 70,
    status: "pending",
    dateCreated: "2024-12-15",
    dueDate: "2025-01-15",
  },
  {
    id: "bill-2",
    patientId: "pat-2",
    patientName: "Sarah Johnson",
    appointmentId: "apt-2",
    services: [
      { name: "Emergency Room Visit", code: "99284", amount: 500 },
      { name: "CT Scan", code: "70450", amount: 800 },
    ],
    totalAmount: 1300,
    insuranceCovered: 1040,
    patientOwes: 260,
    status: "insurance-processing",
    dateCreated: "2024-12-14",
    dueDate: "2025-01-14",
  },
  {
    id: "bill-3",
    patientId: "pat-3",
    patientName: "Michael Brown",
    appointmentId: "apt-3",
    services: [{ name: "Pediatric Checkup", code: "99391", amount: 120 }],
    totalAmount: 120,
    insuranceCovered: 96,
    patientOwes: 24,
    status: "paid",
    dateCreated: "2024-12-10",
    dueDate: "2025-01-10",
    paymentMethod: "Credit Card",
  },
  {
    id: "bill-4",
    patientId: "pat-1",
    patientName: "John Smith",
    services: [
      { name: "Follow-up Consultation", code: "99213", amount: 180 },
      { name: "Blood Work", code: "80053", amount: 75 },
    ],
    totalAmount: 255,
    insuranceCovered: 204,
    patientOwes: 51,
    status: "overdue",
    dateCreated: "2024-11-15",
    dueDate: "2024-12-15",
  },
]

export function BillingManagement() {
  const [billingRecords, setBillingRecords] = useState<BillingRecord[]>(mockBillingRecords)
  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState<string>("all")

  const filteredRecords = billingRecords.filter((record) => {
    const matchesSearch =
      record.patientName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      record.id.toLowerCase().includes(searchTerm.toLowerCase())

    const matchesStatus = statusFilter === "all" || record.status === statusFilter

    return matchesSearch && matchesStatus
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "paid":
        return "bg-green-100 text-green-800 hover:bg-green-200"
      case "pending":
        return "bg-yellow-100 text-yellow-800 hover:bg-yellow-200"
      case "overdue":
        return "bg-red-100 text-red-800 hover:bg-red-200"
      case "insurance-processing":
        return "bg-blue-100 text-blue-800 hover:bg-blue-200"
      default:
        return "bg-gray-100 text-gray-800 hover:bg-gray-200"
    }
  }

  const totalRevenue = billingRecords.reduce((sum, record) => sum + record.totalAmount, 0)
  const totalPaid = billingRecords
    .filter((r) => r.status === "paid")
    .reduce((sum, record) => sum + record.totalAmount, 0)
  const totalPending = billingRecords
    .filter((r) => r.status === "pending" || r.status === "overdue")
    .reduce((sum, record) => sum + record.patientOwes, 0)

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold">Billing Management</h2>
          <p className="text-muted-foreground">Manage patient billing and payments</p>
        </div>
        <Button>
          <FileText className="mr-2 h-4 w-4" />
          Create Invoice
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Total Revenue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold">${totalRevenue.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">All time</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Paid</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-green-600">${totalPaid.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Collected</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Pending</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-yellow-600">${totalPending.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">Outstanding</p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-2">
            <CardTitle className="text-sm font-medium">Overdue</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="text-2xl font-bold text-red-600">
              $
              {billingRecords
                .filter((r) => r.status === "overdue")
                .reduce((sum, record) => sum + record.patientOwes, 0)
                .toLocaleString()}
            </div>
            <p className="text-xs text-muted-foreground">Past due</p>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Billing Records ({filteredRecords.length})</CardTitle>
              <CardDescription>Manage patient invoices and payments</CardDescription>
            </div>
            <div className="flex items-center space-x-2">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search billing..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 w-64"
                />
              </div>
              <Select value={statusFilter} onValueChange={setStatusFilter}>
                <SelectTrigger className="w-40">
                  <SelectValue placeholder="Status" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Status</SelectItem>
                  <SelectItem value="pending">Pending</SelectItem>
                  <SelectItem value="paid">Paid</SelectItem>
                  <SelectItem value="overdue">Overdue</SelectItem>
                  <SelectItem value="insurance-processing">Insurance Processing</SelectItem>
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Patient & Invoice</TableHead>
                <TableHead>Services</TableHead>
                <TableHead>Amount</TableHead>
                <TableHead>Insurance</TableHead>
                <TableHead>Patient Owes</TableHead>
                <TableHead>Status</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {filteredRecords.map((record) => (
                <TableRow key={record.id}>
                  <TableCell>
                    <div>
                      <p className="font-medium">{record.patientName}</p>
                      <p className="text-sm text-muted-foreground">Invoice: {record.id}</p>
                      <p className="text-xs text-muted-foreground">
                        Created: {new Date(record.dateCreated).toLocaleDateString()}
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="space-y-1">
                      {record.services.map((service, index) => (
                        <div key={index}>
                          <p className="text-sm font-medium">{service.name}</p>
                          <p className="text-xs text-muted-foreground">
                            {service.code} - ${service.amount}
                          </p>
                        </div>
                      ))}
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <DollarSign className="mr-1 h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{record.totalAmount.toLocaleString()}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div>
                      <p className="text-sm font-medium text-green-600">${record.insuranceCovered.toLocaleString()}</p>
                      <p className="text-xs text-muted-foreground">
                        {Math.round((record.insuranceCovered / record.totalAmount) * 100)}% covered
                      </p>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center">
                      <DollarSign className="mr-1 h-4 w-4 text-muted-foreground" />
                      <span className="font-medium text-red-600">{record.patientOwes.toLocaleString()}</span>
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge className={getStatusColor(record.status)}>
                      {record.status.replace("-", " ").toUpperCase()}
                    </Badge>
                    {record.status === "overdue" && (
                      <p className="text-xs text-red-600 mt-1">Due: {new Date(record.dueDate).toLocaleDateString()}</p>
                    )}
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Button variant="ghost" size="sm">
                        <FileText className="h-4 w-4" />
                      </Button>
                      {record.status !== "paid" && (
                        <Button variant="ghost" size="sm">
                          <CreditCard className="h-4 w-4" />
                        </Button>
                      )}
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
            <CardTitle>Payment Status Overview</CardTitle>
            <CardDescription>Distribution of billing statuses</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {Object.entries(
                billingRecords.reduce(
                  (acc, record) => {
                    acc[record.status] = (acc[record.status] || 0) + 1
                    return acc
                  },
                  {} as Record<string, number>,
                ),
              ).map(([status, count]) => (
                <div key={status} className="flex items-center justify-between">
                  <div className="flex items-center space-x-2">
                    <Badge className={getStatusColor(status)}>{status.replace("-", " ").toUpperCase()}</Badge>
                  </div>
                  <span className="font-semibold">{count} invoices</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Overdue Alerts</CardTitle>
            <CardDescription>Invoices requiring immediate attention</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {billingRecords
                .filter((record) => record.status === "overdue")
                .map((record) => (
                  <div key={record.id} className="flex items-center justify-between p-3 border rounded-lg">
                    <div className="flex items-center space-x-3">
                      <AlertCircle className="h-4 w-4 text-red-500" />
                      <div>
                        <p className="font-medium text-sm">{record.patientName}</p>
                        <p className="text-xs text-muted-foreground">
                          Due: {new Date(record.dueDate).toLocaleDateString()}
                        </p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-medium text-red-600">${record.patientOwes}</p>
                      <Badge variant="destructive" className="text-xs">
                        OVERDUE
                      </Badge>
                    </div>
                  </div>
                ))}
              {billingRecords.filter((record) => record.status === "overdue").length === 0 && (
                <div className="flex items-center justify-center p-6 text-muted-foreground">
                  <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
                  No overdue invoices
                </div>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
