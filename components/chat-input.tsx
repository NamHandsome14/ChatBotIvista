"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Send, Square } from "lucide-react"
import { useChatStore } from "@/lib/store/use-chat-store"

interface ChatInputProps {
  onSend: (message: string) => void
  onStop?: () => void
  disabled?: boolean
  isStreaming?: boolean
}

const placeholders: Record<string, string> = {
  procedure: "Hoi ve thu tuc hanh chinh...",
  legal: "Hoi ve tu van phap luat...",
  normal: "Hoi bat cu dieu gi...",
}

export function ChatInput({ onSend, onStop, disabled, isStreaming }: ChatInputProps) {
  const [value, setValue] = useState("")
  const textareaRef = useRef<HTMLTextAreaElement>(null)
  const { selectedDoctype } = useChatStore()

  const placeholder = placeholders[selectedDoctype] || placeholders.normal

  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = "auto"
      textareaRef.current.style.height = `${Math.min(textareaRef.current.scrollHeight, 200)}px`
    }
  }, [value])

  const handleSubmit = () => {
    if (value.trim() && !disabled && !isStreaming) {
      onSend(value.trim())
      setValue("")
    }
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSubmit()
    }
  }

  return (
    <div className="flex items-end gap-2">
      <Textarea
        ref={textareaRef}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder={placeholder}
        disabled={disabled || isStreaming}
        className="min-h-[48px] max-h-[200px] resize-none rounded-xl border-border bg-muted/50 px-4 py-3 text-sm focus-visible:ring-1"
        rows={1}
      />
      {isStreaming ? (
        <Button
          onClick={onStop}
          size="icon"
          variant="destructive"
          className="h-12 w-12 shrink-0 rounded-xl"
        >
          <Square className="h-4 w-4" />
          <span className="sr-only">Dung lai</span>
        </Button>
      ) : (
        <Button
          onClick={handleSubmit}
          disabled={disabled || !value.trim()}
          size="icon"
          className="h-12 w-12 shrink-0 rounded-xl bg-blue-500 hover:bg-blue-600"
        >
          <Send className="h-4 w-4" />
          <span className="sr-only">Gui tin nhan</span>
        </Button>
      )}
    </div>
  )
}
