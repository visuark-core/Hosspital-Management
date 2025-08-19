"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Separator } from "@/components/ui/separator"
import {
  MessageCircle,
  Send,
  Paperclip,
  Phone,
  Video,
  MoreVertical,
  Search,
  AlertTriangle,
  CheckCheck,
  Users,
} from "lucide-react"
import type { Conversation, Message } from "@/types/chat"

const mockConversations: Conversation[] = [
  {
    id: "1",
    participants: [
      { id: "1", name: "Dr. Sarah Wilson", role: "doctor", isOnline: true },
      { id: "2", name: "John Doe", role: "patient", isOnline: false },
    ],
    lastMessage: {
      id: "1",
      senderId: "1",
      senderName: "Dr. Sarah Wilson",
      senderRole: "doctor",
      receiverId: "2",
      receiverName: "John Doe",
      receiverRole: "patient",
      content: "Your test results look good. Let's schedule a follow-up in 2 weeks.",
      timestamp: "2024-01-15T14:30:00Z",
      type: "text",
      isRead: false,
      isUrgent: false,
    },
    unreadCount: 2,
    isGroup: false,
    type: "direct",
  },
  {
    id: "2",
    participants: [
      { id: "3", name: "Nurse Jennifer", role: "staff", isOnline: true },
      { id: "2", name: "John Doe", role: "patient", isOnline: false },
    ],
    lastMessage: {
      id: "2",
      senderId: "3",
      senderName: "Nurse Jennifer",
      senderRole: "staff",
      receiverId: "2",
      receiverName: "John Doe",
      receiverRole: "patient",
      content: "Please arrive 15 minutes early for your appointment tomorrow.",
      timestamp: "2024-01-15T12:15:00Z",
      type: "text",
      isRead: true,
      isUrgent: false,
    },
    unreadCount: 0,
    isGroup: false,
    type: "direct",
  },
  {
    id: "3",
    participants: [
      { id: "4", name: "Emergency Team", role: "staff", isOnline: true },
      { id: "2", name: "John Doe", role: "patient", isOnline: false },
    ],
    lastMessage: {
      id: "3",
      senderId: "4",
      senderName: "Emergency Team",
      senderRole: "staff",
      receiverId: "2",
      receiverName: "John Doe",
      receiverRole: "patient",
      content: "Emergency protocol activated. Please respond immediately.",
      timestamp: "2024-01-15T16:45:00Z",
      type: "text",
      isRead: false,
      isUrgent: true,
    },
    unreadCount: 1,
    isGroup: true,
    type: "emergency",
  },
]

const mockMessages: Message[] = [
  {
    id: "1",
    senderId: "1",
    senderName: "Dr. Sarah Wilson",
    senderRole: "doctor",
    receiverId: "2",
    receiverName: "John Doe",
    receiverRole: "patient",
    content: "Hello John, I've reviewed your recent lab results.",
    timestamp: "2024-01-15T14:00:00Z",
    type: "text",
    isRead: true,
    isUrgent: false,
  },
  {
    id: "2",
    senderId: "2",
    senderName: "John Doe",
    senderRole: "patient",
    receiverId: "1",
    receiverName: "Dr. Sarah Wilson",
    receiverRole: "doctor",
    content: "Thank you, Doctor. How do they look?",
    timestamp: "2024-01-15T14:15:00Z",
    type: "text",
    isRead: true,
    isUrgent: false,
  },
  {
    id: "3",
    senderId: "1",
    senderName: "Dr. Sarah Wilson",
    senderRole: "doctor",
    receiverId: "2",
    receiverName: "John Doe",
    receiverRole: "patient",
    content: "Your test results look good. Let's schedule a follow-up in 2 weeks.",
    timestamp: "2024-01-15T14:30:00Z",
    type: "text",
    isRead: false,
    isUrgent: false,
  },
]

export function ChatSystem() {
  const [conversations, setConversations] = useState<Conversation[]>(mockConversations)
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(conversations[0])
  const [messages, setMessages] = useState<Message[]>(mockMessages)
  const [newMessage, setNewMessage] = useState("")
  const [searchQuery, setSearchQuery] = useState("")

  const getRoleColor = (role: string) => {
    switch (role) {
      case "doctor":
        return "bg-blue-100 text-blue-800"
      case "staff":
        return "bg-green-100 text-green-800"
      case "manager":
        return "bg-purple-100 text-purple-800"
      case "admin":
        return "bg-red-100 text-red-800"
      case "patient":
        return "bg-gray-100 text-gray-800"
      default:
        return "bg-gray-100 text-gray-800"
    }
  }

  const formatTime = (timestamp: string) => {
    const date = new Date(timestamp)
    return date.toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  }

  const formatDate = (timestamp: string) => {
    const date = new Date(timestamp)
    const today = new Date()
    const yesterday = new Date(today)
    yesterday.setDate(yesterday.getDate() - 1)

    if (date.toDateString() === today.toDateString()) {
      return "Today"
    } else if (date.toDateString() === yesterday.toDateString()) {
      return "Yesterday"
    } else {
      return date.toLocaleDateString()
    }
  }

  const sendMessage = () => {
    if (!newMessage.trim() || !selectedConversation) return

    const message: Message = {
      id: Date.now().toString(),
      senderId: "2", // Current user
      senderName: "John Doe",
      senderRole: "patient",
      receiverId: selectedConversation.participants[0].id,
      receiverName: selectedConversation.participants[0].name,
      receiverRole: selectedConversation.participants[0].role,
      content: newMessage,
      timestamp: new Date().toISOString(),
      type: "text",
      isRead: false,
      isUrgent: false,
    }

    setMessages([...messages, message])
    setNewMessage("")
  }

  const filteredConversations = conversations.filter(
    (conv) =>
      conv.participants.some((p) => p.name.toLowerCase().includes(searchQuery.toLowerCase())) ||
      conv.lastMessage.content.toLowerCase().includes(searchQuery.toLowerCase()),
  )

  return (
    <div className="flex h-[600px] border border-border rounded-lg overflow-hidden">
      {/* Conversations List */}
      <div className="w-1/3 border-r border-border bg-background">
        <div className="p-4 border-b border-border">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-foreground">Messages</h3>
            <Button size="sm" className="bg-primary hover:bg-primary/90">
              <MessageCircle className="h-4 w-4" />
            </Button>
          </div>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search conversations..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>
        </div>

        <ScrollArea className="h-[calc(600px-120px)]">
          <div className="p-2">
            {filteredConversations.map((conversation) => (
              <div
                key={conversation.id}
                onClick={() => setSelectedConversation(conversation)}
                className={`p-3 rounded-lg cursor-pointer transition-colors ${
                  selectedConversation?.id === conversation.id
                    ? "bg-primary/10 border border-primary/20"
                    : "hover:bg-muted/50"
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <Avatar className="h-10 w-10">
                      <AvatarImage src="/placeholder.svg" />
                      <AvatarFallback className={getRoleColor(conversation.participants[0].role)}>
                        {conversation.participants[0].name
                          .split(" ")
                          .map((n) => n[0])
                          .join("")}
                      </AvatarFallback>
                    </Avatar>
                    {conversation.participants[0].isOnline && (
                      <div className="absolute -bottom-1 -right-1 h-3 w-3 bg-green-500 border-2 border-background rounded-full" />
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between">
                      <p className="font-medium text-foreground truncate">{conversation.participants[0].name}</p>
                      <div className="flex items-center gap-1">
                        {conversation.type === "emergency" && <AlertTriangle className="h-4 w-4 text-red-500" />}
                        {conversation.isGroup && <Users className="h-4 w-4 text-muted-foreground" />}
                        <span className="text-xs text-muted-foreground">
                          {formatTime(conversation.lastMessage.timestamp)}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between mt-1">
                      <p className="text-sm text-muted-foreground truncate">{conversation.lastMessage.content}</p>
                      {conversation.unreadCount > 0 && (
                        <Badge variant="default" className="ml-2 h-5 w-5 p-0 flex items-center justify-center text-xs">
                          {conversation.unreadCount}
                        </Badge>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </ScrollArea>
      </div>

      {/* Chat Area */}
      <div className="flex-1 flex flex-col">
        {selectedConversation ? (
          <>
            {/* Chat Header */}
            <div className="p-4 border-b border-border bg-background">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-10 w-10">
                    <AvatarImage src="/placeholder.svg" />
                    <AvatarFallback className={getRoleColor(selectedConversation.participants[0].role)}>
                      {selectedConversation.participants[0].name
                        .split(" ")
                        .map((n) => n[0])
                        .join("")}
                    </AvatarFallback>
                  </Avatar>
                  <div>
                    <h3 className="font-semibold text-foreground">{selectedConversation.participants[0].name}</h3>
                    <div className="flex items-center gap-2">
                      <Badge variant="outline" className="text-xs">
                        {selectedConversation.participants[0].role}
                      </Badge>
                      <span className="text-xs text-muted-foreground">
                        {selectedConversation.participants[0].isOnline ? "Online" : "Offline"}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <Button variant="outline" size="sm">
                    <Phone className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <Video className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="sm">
                    <MoreVertical className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-4">
              <div className="space-y-4">
                {messages.map((message, index) => {
                  const isCurrentUser = message.senderId === "2"
                  const showDate =
                    index === 0 || formatDate(messages[index - 1].timestamp) !== formatDate(message.timestamp)

                  return (
                    <div key={message.id}>
                      {showDate && (
                        <div className="flex items-center justify-center my-4">
                          <Separator className="flex-1" />
                          <span className="px-3 text-xs text-muted-foreground bg-background">
                            {formatDate(message.timestamp)}
                          </span>
                          <Separator className="flex-1" />
                        </div>
                      )}

                      <div className={`flex ${isCurrentUser ? "justify-end" : "justify-start"}`}>
                        <div className={`max-w-[70%] ${isCurrentUser ? "order-2" : "order-1"}`}>
                          {!isCurrentUser && (
                            <div className="flex items-center gap-2 mb-1">
                              <Avatar className="h-6 w-6">
                                <AvatarFallback className={`${getRoleColor(message.senderRole)} text-xs`}>
                                  {message.senderName
                                    .split(" ")
                                    .map((n) => n[0])
                                    .join("")}
                                </AvatarFallback>
                              </Avatar>
                              <span className="text-xs text-muted-foreground">{message.senderName}</span>
                            </div>
                          )}

                          <div
                            className={`p-3 rounded-lg ${
                              isCurrentUser ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                            } ${message.isUrgent ? "border-2 border-red-500" : ""}`}
                          >
                            <p className="text-sm">{message.content}</p>
                            <div
                              className={`flex items-center justify-end gap-1 mt-1 ${
                                isCurrentUser ? "text-primary-foreground/70" : "text-muted-foreground"
                              }`}
                            >
                              <span className="text-xs">{formatTime(message.timestamp)}</span>
                              {isCurrentUser && (
                                <CheckCheck className={`h-3 w-3 ${message.isRead ? "text-blue-400" : ""}`} />
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </ScrollArea>

            {/* Message Input */}
            <div className="p-4 border-t border-border bg-background">
              <div className="flex items-center gap-2">
                <Button variant="outline" size="sm">
                  <Paperclip className="h-4 w-4" />
                </Button>
                <Input
                  placeholder="Type a message..."
                  value={newMessage}
                  onChange={(e) => setNewMessage(e.target.value)}
                  onKeyPress={(e) => e.key === "Enter" && sendMessage()}
                  className="flex-1"
                />
                <Button onClick={sendMessage} className="bg-primary hover:bg-primary/90">
                  <Send className="h-4 w-4" />
                </Button>
              </div>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center bg-muted/20">
            <div className="text-center">
              <MessageCircle className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
              <h3 className="text-lg font-semibold text-foreground mb-2">Select a conversation</h3>
              <p className="text-muted-foreground">Choose a conversation from the list to start messaging</p>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
