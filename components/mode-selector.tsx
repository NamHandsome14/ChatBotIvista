"use client"

import { useChatStore } from "@/lib/store/use-chat-store"
import { cn } from "@/lib/utils"
import { FileText, Scale, MessageCircle } from "lucide-react"

const modes = [
  { value: "procedure", label: "Thu tuc", icon: FileText, color: "bg-amber-500" },
  { value: "legal", label: "Phap luat", icon: Scale, color: "bg-emerald-500" },
  { value: "normal", label: "Chat", icon: MessageCircle, color: "bg-blue-500" },
] as const

interface ModeSelectorProps {
  variant?: "segmented" | "cards"
}

export function ModeSelector({ variant = "segmented" }: ModeSelectorProps) {
  const { selectedDoctype, setDoctype } = useChatStore()

  if (variant === "cards") {
    return (
      <div className="flex gap-2">
        {modes.map((mode) => {
          const isActive = selectedDoctype === mode.value
          return (
            <button
              key={mode.value}
              onClick={() => setDoctype(mode.value)}
              className={cn(
                "flex items-center gap-2 rounded-lg border px-3 py-2 text-sm transition-all",
                isActive
                  ? `${mode.color} border-transparent text-white shadow-md`
                  : "border-border bg-background text-foreground hover:bg-muted"
              )}
            >
              <mode.icon className="h-4 w-4" />
              <span>{mode.label}</span>
            </button>
          )
        })}
      </div>
    )
  }

  return (
    <div className="inline-flex rounded-lg border border-border bg-muted p-1">
      {modes.map((mode) => {
        const isActive = selectedDoctype === mode.value
        return (
          <button
            key={mode.value}
            onClick={() => setDoctype(mode.value)}
            className={cn(
              "flex items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-medium transition-all",
              isActive
                ? "bg-background text-foreground shadow-sm"
                : "text-muted-foreground hover:text-foreground"
            )}
          >
            <mode.icon className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">{mode.label}</span>
          </button>
        )
      })}
    </div>
  )
}
