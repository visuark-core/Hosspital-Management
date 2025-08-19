"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { LayoutDashboard, UserPlus, Calendar, FileText, CreditCard, Users, ClipboardList, Phone } from "lucide-react"

const staffMenuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/staff" },
  { icon: UserPlus, label: "Patient Registration", href: "/staff/registration" },
  { icon: Calendar, label: "Appointments", href: "/staff/appointments" },
  { icon: FileText, label: "Patient Records", href: "/staff/records" },
  { icon: CreditCard, label: "Billing", href: "/staff/billing" },
  { icon: ClipboardList, label: "Daily Tasks", href: "/staff/tasks" },
  { icon: Users, label: "Patient Management", href: "/staff/patients" },
  { icon: Phone, label: "Contact Center", href: "/staff/contact" },
]

export function StaffSidebar() {
  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-sidebar-foreground">Medical Staff</h2>
        <p className="text-sm text-sidebar-foreground/70">Patient care operations</p>
      </div>
      <Separator />
      <ScrollArea className="flex-1 px-3">
        <div className="space-y-2 py-4">
          {staffMenuItems.map((item) => (
            <Button
              key={item.href}
              variant="ghost"
              className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            >
              <item.icon className="mr-3 h-4 w-4" />
              {item.label}
            </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
