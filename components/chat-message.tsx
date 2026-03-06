"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Avatar, AvatarFallback } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { User, Bot, Copy, Check, RotateCcw } from "lucide-react"

interface ChatMessageProps {
  role: "user" | "assistant"
  content: string
  isStreaming?: boolean
  onRegenerate?: () => void
}

export function ChatMessage({ role, content, isStreaming, onRegenerate }: ChatMessageProps) {
  const [copied, setCopied] = useState(false)
  const isUser = role === "user"

  const handleCopy = async () => {
    await navigator.clipboard.writeText(content)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div
      className={cn(
        "group flex gap-3 py-4",
        isUser ? "flex-row-reverse" : "flex-row"
      )}
    >
      <Avatar className={cn(
        "h-8 w-8 shrink-0",
        isUser ? "bg-blue-500" : "bg-emerald-500"
      )}>
        <AvatarFallback className={cn(
          isUser ? "bg-blue-500 text-white" : "bg-emerald-500 text-white"
        )}>
          {isUser ? <User className="h-4 w-4" /> : <Bot className="h-4 w-4" />}
        </AvatarFallback>
      </Avatar>
      <div className={cn("flex flex-col gap-1", isUser ? "items-end" : "items-start")}>
        <div
          className={cn(
            "rounded-2xl px-4 py-3 max-w-[85%]",
            isUser
              ? "bg-blue-500 text-white rounded-br-md"
              : "bg-muted text-foreground rounded-bl-md"
          )}
        >
          <div className="prose prose-sm dark:prose-invert max-w-none">
            <p className="m-0 whitespace-pre-wrap text-sm leading-relaxed">
              {content}
              {isStreaming && (
                <span className="ml-1 inline-block h-4 w-1.5 animate-pulse rounded-full bg-current" />
              )}
            </p>
          </div>
        </div>
        
        {!isStreaming && content && (
          <div className={cn(
            "flex gap-1 opacity-0 transition-opacity group-hover:opacity-100",
            isUser ? "flex-row-reverse" : "flex-row"
          )}>
            <Button
              variant="ghost"
              size="icon"
              className="h-7 w-7 text-muted-foreground hover:text-foreground"
              onClick={handleCopy}
            >
              {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
              <span className="sr-only">Sao chep</span>
            </Button>
            {!isUser && onRegenerate && (
              <Button
                variant="ghost"
                size="icon"
                className="h-7 w-7 text-muted-foreground hover:text-foreground"
                onClick={onRegenerate}
              >
                <RotateCcw className="h-3.5 w-3.5" />
                <span className="sr-only">Tao lai</span>
              </Button>
            )}
          </div>
        )}
      </div>
    </div>
  )
}
