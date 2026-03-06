"use client"

import { cn } from "@/lib/utils"
import { MessageSquare, Trash2 } from "lucide-react"

interface Conversation {
  id: string
  title: string
  updatedAt: Date
}

interface SidebarConversationProps {
  conversations: Conversation[]
  activeId?: string
  onSelect: (id: string) => void
  onDelete?: (id: string) => void
}

export function SidebarConversation({
  conversations,
  activeId,
  onSelect,
  onDelete,
}: SidebarConversationProps) {
  if (conversations.length === 0) {
    return (
      <div className="px-3 py-4 text-center text-sm text-muted-foreground">
        Chua co cuoc tro chuyen nao
      </div>
    )
  }

  return (
    <div className="flex flex-col gap-0.5">
      {conversations.map((conversation) => {
        const isActive = activeId === conversation.id
        return (
          <div
            key={conversation.id}
            className={cn(
              "group relative flex items-center rounded-lg transition-colors",
              isActive
                ? "bg-sidebar-accent"
                : "hover:bg-sidebar-accent/50"
            )}
          >
            <button
              onClick={() => onSelect(conversation.id)}
              className={cn(
                "flex flex-1 items-center gap-3 px-3 py-2.5 text-left text-sm",
                isActive
                  ? "text-sidebar-accent-foreground"
                  : "text-sidebar-foreground"
              )}
            >
              <MessageSquare className="h-4 w-4 shrink-0" />
              <span className="truncate">{conversation.title}</span>
            </button>
            {onDelete && (
              <button
                onClick={(e) => {
                  e.stopPropagation()
                  onDelete(conversation.id)
                }}
                className="mr-2 rounded p-1 opacity-0 transition-opacity hover:bg-destructive/20 group-hover:opacity-100"
              >
                <Trash2 className="h-3.5 w-3.5 text-muted-foreground hover:text-destructive" />
                <span className="sr-only">Xoa</span>
              </button>
            )}
          </div>
        )
      })}
    </div>
  )
}
