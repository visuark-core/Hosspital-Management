"use client"

import { Button } from "@/components/ui/button"
import Link from "next/link"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Building2, Users, BarChart3, Settings, Shield, Database, UserCheck, Activity } from "lucide-react"

const adminMenuItems = [
  { icon: BarChart3, label: "Dashboard", href: "/admin" },
  { icon: Building2, label: "Hospital Management", href: "/admin/hospitals" },
  { icon: UserCheck, label: "Manager Assignment", href: "/admin/managers" },
  { icon: Users, label: "System Users", href: "/admin/users" },
  { icon: Database, label: "System Analytics", href: "/admin/analytics" },
  { icon: Activity, label: "System Health", href: "/admin/health" },
  { icon: Shield, label: "Security", href: "/admin/security" },
  { icon: Settings, label: "Settings", href: "/admin/settings" },
]

export function AdminSidebar() {
  return (
    <div className="w-64 bg-sidebar border-r border-sidebar-border">
      <div className="p-6">
        <h2 className="text-lg font-semibold text-sidebar-foreground">System Admin</h2>
        <p className="text-sm text-sidebar-foreground/70">Full system control</p>
      </div>
      <Separator />
      <ScrollArea className="flex-1 px-3">
        <div className="space-y-2 py-4">
          {adminMenuItems.map((item) => (
            <Link key={item.href} href={item.href} passHref legacyBehavior>
              <Button
                asChild
                variant="ghost"
                className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
              >
                <a>
                  <item.icon className="mr-3 h-4 w-4" />
                  {item.label}
                </a>
              </Button>
            </Link>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
