"use client"

import { useState } from "react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import { Bell, BellOff, Calendar, MessageSquare, Pill, AlertTriangle, Clock, Settings, Check, X } from "lucide-react"
import type { Notification } from "@/types/chat"

const mockNotifications: Notification[] = [
  {
    id: "1",
    type: "appointment",
    title: "Upcoming Appointment",
    message: "You have an appointment with Dr. Sarah Wilson tomorrow at 10:00 AM",
    timestamp: "2024-01-15T16:00:00Z",
    isRead: false,
    priority: "high",
    actionUrl: "/appointments",
    actionLabel: "View Details",
    userId: "2",
  },
  {
    id: "2",
    type: "message",
    title: "New Message",
    message: "Dr. Sarah Wilson sent you a message about your test results",
    timestamp: "2024-01-15T14:30:00Z",
    isRead: false,
    priority: "medium",
    actionUrl: "/chat",
    actionLabel: "Read Message",
    userId: "2",
  },
  {
    id: "3",
    type: "prescription",
    title: "Prescription Refill",
    message: "Your prescription for Metformin is ready for pickup",
    timestamp: "2024-01-15T12:15:00Z",
    isRead: true,
    priority: "medium",
    actionUrl: "/prescriptions",
    actionLabel: "View Prescription",
    userId: "2",
  },
  {
    id: "4",
    type: "alert",
    title: "Emergency Alert",
    message: "Emergency protocol activated. Please respond immediately.",
    timestamp: "2024-01-15T16:45:00Z",
    isRead: false,
    priority: "urgent",
    actionUrl: "/emergency",
    actionLabel: "Respond",
    userId: "2",
  },
  {
    id: "5",
    type: "reminder",
    title: "Health Reminder",
    message: "Don't forget to take your evening medication",
    timestamp: "2024-01-15T18:00:00Z",
    isRead: true,
    priority: "low",
    userId: "2",
  },
  {
    id: "6",
    type: "system",
    title: "System Update",
    message: "Your health records have been updated with new lab results",
    timestamp: "2024-01-15T10:30:00Z",
    isRead: true,
    priority: "low",
    userId: "2",
  },
]

export function NotificationCenter() {
  const [notifications, setNotifications] = useState<Notification[]>(mockNotifications)
  const [showSettings, setShowSettings] = useState(false)
  const [filterType, setFilterType] = useState<string>("all")
  const [notificationSettings, setNotificationSettings] = useState({
    appointments: true,
    messages: true,
    prescriptions: true,
    alerts: true,
    reminders: true,
    system: false,
    emailNotifications: true,
    pushNotifications: true,
    smsNotifications: false,
  })

  const getNotificationIcon = (type: string) => {
    switch (type) {
      case "appointment":
        return <Calendar className="h-4 w-4" />
      case "message":
        return <MessageSquare className="h-4 w-4" />
      case "prescription":
        return <Pill className="h-4 w-4" />
      case "alert":
        return <AlertTriangle className="h-4 w-4" />
      case "reminder":
        return <Clock className="h-4 w-4" />
      case "system":
        return <Settings className="h-4 w-4" />
      default:
        return <Bell className="h-4 w-4" />
    }
  }

  const getPriorityColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "text-red-500 bg-red-50 border-red-200"
      case "high":
        return "text-orange-500 bg-orange-50 border-orange-200"
      case "medium":
        return "text-blue-500 bg-blue-50 border-blue-200"
      case "low":
        return "text-gray-500 bg-gray-50 border-gray-200"
      default:
        return "text-gray-500 bg-gray-50 border-gray-200"
    }
  }

  const getPriorityBadgeColor = (priority: string) => {
    switch (priority) {
      case "urgent":
        return "destructive"
      case "high":
        return "default"
      case "medium":
        return "secondary"
      case "low":
        return "outline"
      default:
        return "outline"
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    const now = new Date()
    const diffInMinutes = Math.floor((now.getTime() - date.getTime()) / (1000 * 60))

    if (diffInMinutes < 1) return "Just now"
    if (diffInMinutes < 60) return `${diffInMinutes}m ago`
    if (diffInMinutes < 1440) return `${Math.floor(diffInMinutes / 60)}h ago`
    return `${Math.floor(diffInMinutes / 1440)}d ago`
  }

  const markAsRead = (id: string) => {
    setNotifications(notifications.map((notif) => (notif.id === id ? { ...notif, isRead: true } : notif)))
  }

  const markAllAsRead = () => {
    setNotifications(notifications.map((notif) => ({ ...notif, isRead: true })))
  }

  const deleteNotification = (id: string) => {
    setNotifications(notifications.filter((notif) => notif.id !== id))
  }

  const filteredNotifications = notifications.filter((notif) => filterType === "all" || notif.type === filterType)

  const unreadCount = notifications.filter((notif) => !notif.isRead).length

  if (showSettings) {
    return (
      <Card className="border-border">
        <CardHeader>
          <div className="flex items-center justify-between">
            <CardTitle className="text-foreground">Notification Settings</CardTitle>
            <Button variant="outline" onClick={() => setShowSettings(false)}>
              Back
            </Button>
          </div>
        </CardHeader>
        <CardContent className="space-y-6">
          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Notification Types</h3>
            <div className="space-y-4">
              {Object.entries({
                appointments: "Appointment reminders and updates",
                messages: "New messages from healthcare providers",
                prescriptions: "Prescription refills and updates",
                alerts: "Emergency alerts and urgent notifications",
                reminders: "Health reminders and medication alerts",
                system: "System updates and maintenance notifications",
              }).map(([key, description]) => (
                <div key={key} className="flex items-center justify-between p-3 border border-border rounded-lg">
                  <div>
                    <div className="flex items-center gap-2">
                      {getNotificationIcon(key)}
                      <Label htmlFor={key} className="font-medium text-foreground capitalize">
                        {key}
                      </Label>
                    </div>
                    <p className="text-sm text-muted-foreground mt-1">{description}</p>
                  </div>
                  <Switch
                    id={key}
                    checked={notificationSettings[key as keyof typeof notificationSettings] as boolean}
                    onCheckedChange={(checked) => setNotificationSettings((prev) => ({ ...prev, [key]: checked }))}
                  />
                </div>
              ))}
            </div>
          </div>

          <Separator />

          <div>
            <h3 className="text-lg font-semibold text-foreground mb-4">Delivery Methods</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <Label htmlFor="email" className="text-foreground">
                  Email Notifications
                </Label>
                <Switch
                  id="email"
                  checked={notificationSettings.emailNotifications}
                  onCheckedChange={(checked) =>
                    setNotificationSettings((prev) => ({ ...prev, emailNotifications: checked }))
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="push" className="text-foreground">
                  Push Notifications
                </Label>
                <Switch
                  id="push"
                  checked={notificationSettings.pushNotifications}
                  onCheckedChange={(checked) =>
                    setNotificationSettings((prev) => ({ ...prev, pushNotifications: checked }))
                  }
                />
              </div>
              <div className="flex items-center justify-between">
                <Label htmlFor="sms" className="text-foreground">
                  SMS Notifications
                </Label>
                <Switch
                  id="sms"
                  checked={notificationSettings.smsNotifications}
                  onCheckedChange={(checked) =>
                    setNotificationSettings((prev) => ({ ...prev, smsNotifications: checked }))
                  }
                />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card className="border-border">
      <CardHeader>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <CardTitle className="text-foreground">Notifications</CardTitle>
            {unreadCount > 0 && (
              <Badge variant="default" className="h-5 w-5 p-0 flex items-center justify-center text-xs">
                {unreadCount}
              </Badge>
            )}
          </div>
          <div className="flex items-center gap-2">
            <Button variant="outline" size="sm" onClick={markAllAsRead}>
              <Check className="h-4 w-4 mr-2" />
              Mark All Read
            </Button>
            <Button variant="outline" size="sm" onClick={() => setShowSettings(true)}>
              <Settings className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </CardHeader>
      <CardContent>
        {/* Filter Tabs */}
        <div className="flex items-center gap-2 mb-4 overflow-x-auto">
          <Button variant={filterType === "all" ? "default" : "outline"} size="sm" onClick={() => setFilterType("all")}>
            All
          </Button>
          {["appointment", "message", "prescription", "alert", "reminder", "system"].map((type) => (
            <Button
              key={type}
              variant={filterType === type ? "default" : "outline"}
              size="sm"
              onClick={() => setFilterType(type)}
              className="capitalize"
            >
              {type}
            </Button>
          ))}
        </div>

        <ScrollArea className="h-[400px]">
          <div className="space-y-2">
            {filteredNotifications.length === 0 ? (
              <div className="text-center py-8">
                <BellOff className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                <h3 className="text-lg font-semibold text-foreground mb-2">No notifications</h3>
                <p className="text-muted-foreground">You're all caught up!</p>
              </div>
            ) : (
              filteredNotifications.map((notification) => (
                <div
                  key={notification.id}
                  className={`p-4 border rounded-lg transition-colors ${
                    notification.isRead
                      ? "border-border bg-background"
                      : `border-l-4 ${getPriorityColor(notification.priority)}`
                  }`}
                >
                  <div className="flex items-start justify-between">
                    <div className="flex items-start gap-3 flex-1">
                      <div className={`p-2 rounded-full ${getPriorityColor(notification.priority)}`}>
                        {getNotificationIcon(notification.type)}
                      </div>

                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="font-semibold text-foreground">{notification.title}</h4>
                          <Badge variant={getPriorityBadgeColor(notification.priority) as any} className="text-xs">
                            {notification.priority}
                          </Badge>
                          {!notification.isRead && <div className="h-2 w-2 bg-primary rounded-full" />}
                        </div>

                        <p className="text-sm text-muted-foreground mb-2">{notification.message}</p>

                        <div className="flex items-center justify-between">
                          <span className="text-xs text-muted-foreground">{formatTime(notification.timestamp)}</span>

                          <div className="flex items-center gap-2">
                            {notification.actionUrl && (
                              <Button variant="outline" size="sm">
                                {notification.actionLabel || "View"}
                              </Button>
                            )}
                            {!notification.isRead && (
                              <Button variant="ghost" size="sm" onClick={() => markAsRead(notification.id)}>
                                <Check className="h-4 w-4" />
                              </Button>
                            )}
                            <Button variant="ghost" size="sm" onClick={() => deleteNotification(notification.id)}>
                              <X className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </ScrollArea>
      </CardContent>
    </Card>
  )
}
