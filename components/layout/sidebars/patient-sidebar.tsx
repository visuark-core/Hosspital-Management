"use client"

import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { LayoutDashboard, Calendar, Users, FileText, MessageCircle, Heart, CreditCard, Settings } from "lucide-react"

const patientMenuItems = [
  { icon: LayoutDashboard, label: "Dashboard", href: "/patient" },
  { icon: Calendar, label: "My Appointments", href: "/patient/appointments" },
  { icon: Users, label: "Family Management", href: "/patient/family" },
  { icon: FileText, label: "Medical Records", href: "/patient/records" },
  { icon: MessageCircle, label: "Chat with Doctors", href: "/patient/chat" },
  { icon: Heart, label: "Health Tracking", href: "/patient/health" },
  { icon: CreditCard, label: "Billing & Payments", href: "/patient/billing" },
  { icon: Settings, label: "Profile Settings", href: "/patient/settings" },
]

export function PatientSidebar() {
  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-sidebar-foreground">Patient Portal</h2>
        <p className="text-sm text-sidebar-foreground/70">Your healthcare hub</p>
      </div>
      <Separator />
      <ScrollArea className="flex-1 px-3">
        <div className="space-y-2 py-4">
          {patientMenuItems.map((item) => (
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
