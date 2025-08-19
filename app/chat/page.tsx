import { ChatSystem } from "@/components/chat/chat-system"

export default function ChatPage() {
  return (
    <div className="container mx-auto p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-foreground">Messages</h1>
        <p className="text-muted-foreground">Communicate with your healthcare team</p>
      </div>

      <ChatSystem />
    </div>
  )
}
