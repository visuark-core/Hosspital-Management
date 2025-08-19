export interface Message {
  id: string
  senderId: string
  senderName: string
  senderRole: "admin" | "manager" | "staff" | "doctor" | "patient"
  receiverId: string
  receiverName: string
  receiverRole: "admin" | "manager" | "staff" | "doctor" | "patient"
  content: string
  timestamp: string
  type: "text" | "image" | "file" | "appointment" | "prescription"
  isRead: boolean
  isUrgent: boolean
  attachments?: MessageAttachment[]
}

export interface MessageAttachment {
  id: string
  name: string
  type: "image" | "document" | "report"
  url: string
  size: number
}

export interface Conversation {
  id: string
  participants: ConversationParticipant[]
  lastMessage: Message
  unreadCount: number
  isGroup: boolean
  title?: string
  type: "direct" | "group" | "emergency"
}

export interface ConversationParticipant {
  id: string
  name: string
  role: "admin" | "manager" | "staff" | "doctor" | "patient"
  avatar?: string
  isOnline: boolean
}

export interface Notification {
  id: string
  type: "appointment" | "message" | "prescription" | "alert" | "reminder" | "system"
  title: string
  message: string
  timestamp: string
  isRead: boolean
  priority: "low" | "medium" | "high" | "urgent"
  actionUrl?: string
  actionLabel?: string
  userId: string
  metadata?: Record<string, any>
}
