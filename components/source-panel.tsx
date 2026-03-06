"use client"

import { useState } from "react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { 
  ChevronRight, 
  ChevronLeft, 
  FileText, 
  Scale, 
  ExternalLink,
  X 
} from "lucide-react"

interface Source {
  id: string
  title: string
  type: "legal" | "procedure"
  excerpt?: string
  url?: string
}

interface SourcePanelProps {
  sources: Source[]
  isOpen: boolean
  onToggle: () => void
  onClose: () => void
}

export function SourcePanel({ sources, isOpen, onToggle, onClose }: SourcePanelProps) {
  const [expandedId, setExpandedId] = useState<string | null>(null)

  if (!isOpen) {
    return (
      <Button
        variant="ghost"
        size="icon"
        onClick={onToggle}
        className="fixed right-4 top-20 z-10 h-10 w-10 rounded-full border bg-background shadow-md"
      >
        <ChevronLeft className="h-4 w-4" />
        <span className="sr-only">Mo bang nguon</span>
      </Button>
    )
  }

  return (
    <div className="flex h-full w-80 shrink-0 flex-col border-l border-border bg-background">
      <div className="flex h-14 items-center justify-between border-b border-border px-4">
        <h3 className="font-semibold">Tai lieu tham khao</h3>
        <div className="flex gap-1">
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onToggle}>
            <ChevronRight className="h-4 w-4" />
            <span className="sr-only">Thu gon</span>
          </Button>
          <Button variant="ghost" size="icon" className="h-8 w-8" onClick={onClose}>
            <X className="h-4 w-4" />
            <span className="sr-only">Dong</span>
          </Button>
        </div>
      </div>

      <ScrollArea className="flex-1">
        {sources.length === 0 ? (
          <div className="flex flex-col items-center justify-center px-4 py-12 text-center">
            <FileText className="mb-3 h-10 w-10 text-muted-foreground/50" />
            <p className="text-sm text-muted-foreground">
              Chua co tai lieu tham khao nao
            </p>
            <p className="mt-1 text-xs text-muted-foreground/70">
              Tai lieu se hien thi khi ban hoi ve phap luat hoac thu tuc hanh chinh
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-2 p-3">
            {sources.map((source) => {
              const isExpanded = expandedId === source.id
              const Icon = source.type === "legal" ? Scale : FileText
              const typeColor = source.type === "legal" ? "text-emerald-500" : "text-amber-500"

              return (
                <div
                  key={source.id}
                  className={cn(
                    "rounded-lg border border-border bg-muted/30 transition-all",
                    isExpanded && "bg-muted/50"
                  )}
                >
                  <button
                    onClick={() => setExpandedId(isExpanded ? null : source.id)}
                    className="flex w-full items-start gap-3 p-3 text-left"
                  >
                    <div className={cn("mt-0.5 shrink-0", typeColor)}>
                      <Icon className="h-4 w-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-medium leading-tight">{source.title}</p>
                      {!isExpanded && source.excerpt && (
                        <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                          {source.excerpt}
                        </p>
                      )}
                    </div>
                  </button>

                  {isExpanded && (
                    <div className="border-t border-border px-3 pb-3">
                      {source.excerpt && (
                        <p className="mt-3 text-xs leading-relaxed text-muted-foreground">
                          {source.excerpt}
                        </p>
                      )}
                      {source.url && (
                        <a
                          href={source.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="mt-3 inline-flex items-center gap-1 text-xs text-blue-500 hover:underline"
                        >
                          Xem chi tiet
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        )}
      </ScrollArea>

      <div className="border-t border-border p-3">
        <p className="text-center text-xs text-muted-foreground">
          {sources.length} tai lieu
        </p>
      </div>
    </div>
  )
}
