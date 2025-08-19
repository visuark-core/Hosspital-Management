"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { LayoutDashboard, Calendar, Users, FileText, MessageCircle, Video, Stethoscope, Clock } from "lucide-react"

const doctorMenuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/doctor" },
  { icon: Calendar, label: "My Appointments", href: "/doctor/appointments" },
  { icon: Users, label: "My Patients", href: "/doctor/patients" },
  { icon: FileText, label: "Patient Records", href: "/doctor/records" },
  { icon: Video, label: "Online Consultations", href: "/doctor/consultations" },
  { icon: MessageCircle, label: "Patient Chat", href: "/doctor/chat" },
  { icon: Stethoscope, label: "Medical Tools", href: "/doctor/tools" },
  { icon: Clock, label: "Schedule", href: "/doctor/schedule" },
]

export function DoctorSidebar() {
  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-sidebar-foreground">Medical Practice</h2>
        <p className="text-sm text-sidebar-foreground/70">Patient consultations</p>
      </div>
      <Separator />
      <ScrollArea className="flex-1 px-3">
        <div className="space-y-2 py-4">
          {doctorMenuItems.map((item) => (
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
