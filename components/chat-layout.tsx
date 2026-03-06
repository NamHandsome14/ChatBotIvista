"use client"

import { useRouter } from "next/navigation"
import { useChatStore } from "@/lib/store/use-chat-store"
import { SidebarConversation } from "@/components/sidebar-conversation"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarProvider,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar"
import { Plus, Bot } from "lucide-react"

interface ChatLayoutProps {
  children: React.ReactNode
  headerContent?: React.ReactNode
}

export function ChatLayout({ children, headerContent }: ChatLayoutProps) {
  const router = useRouter()
  const { 
    conversations, 
    activeConversationId, 
    createNewChat, 
    selectConversation,
    deleteConversation,
    setDoctype,
  } = useChatStore()

  const handleNewChat = () => {
    createNewChat()
    setDoctype("normal")
  }

  const handleSelectConversation = (id: string) => {
    selectConversation(id)
  }

  const handleDeleteConversation = (id: string) => {
    deleteConversation(id)
  }

  // Transform conversations for the sidebar component
  const sidebarConversations = conversations.map((c) => ({
    id: c.id,
    title: c.title,
    updatedAt: c.updatedAt,
  }))

  return (
    <SidebarProvider defaultOpen={true}>
      <Sidebar className="border-r border-sidebar-border">
        <SidebarHeader className="border-b border-sidebar-border p-4">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Bot className="h-5 w-5 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-semibold text-sidebar-foreground">AI Chatbot</span>
              <span className="text-xs text-muted-foreground">Tro ly ao</span>
            </div>
          </div>
          <Button
            onClick={handleNewChat}
            className="mt-4 w-full justify-start gap-2"
            variant="outline"
          >
            <Plus className="h-4 w-4" />
            Cuoc tro chuyen moi
          </Button>
        </SidebarHeader>
        <SidebarContent>
          <ScrollArea className="h-full">
            <div className="px-2 py-3">
              <p className="mb-2 px-2 text-xs font-medium uppercase tracking-wider text-muted-foreground">
                Lich su tro chuyen
              </p>
              <SidebarConversation
                conversations={sidebarConversations}
                activeId={activeConversationId || undefined}
                onSelect={handleSelectConversation}
                onDelete={handleDeleteConversation}
              />
            </div>
          </ScrollArea>
        </SidebarContent>
      </Sidebar>
      <SidebarInset className="flex h-screen flex-col overflow-hidden">
        <header className="flex h-14 shrink-0 items-center gap-4 border-b border-border px-4 lg:px-6">
          <SidebarTrigger />
          {headerContent}
        </header>
        <div className="flex flex-1 flex-col overflow-hidden">
          {children}
        </div>
      </SidebarInset>
    </SidebarProvider>
  )
}
