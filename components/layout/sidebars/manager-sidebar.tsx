"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { LayoutDashboard, Users, Calendar, Bed, UserPlus, FileText, BarChart3, Settings } from "lucide-react"

const managerMenuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/manager" },
  { icon: Users, label: "Staff Management", href: "/manager/staff" },
  { icon: UserPlus, label: "Doctor Management", href: "/manager/doctors" },
  { icon: Calendar, label: "Appointments", href: "/manager/appointments" },
  { icon: Bed, label: "Resources", href: "/manager/resources" },
  { icon: FileText, label: "Reports", href: "/manager/reports" },
  { icon: BarChart3, label: "Analytics", href: "/manager/analytics" },
  { icon: Settings, label: "Hospital Settings", href: "/manager/settings" },
]

export function ManagerSidebar() {
  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-sidebar-foreground">Hospital Manager</h2>
        <p className="text-sm text-sidebar-foreground/70">Manage hospital operations</p>
      </div>
      <Separator />
      <ScrollArea className="flex-1 px-3">
        <div className="space-y-2 py-4">
          {managerMenuItems.map((item) => (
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
