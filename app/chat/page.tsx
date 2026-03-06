"use client"

import { useRef, useEffect } from "react"
import { useChatStore } from "@/lib/store/use-chat-store"
import { ChatLayout } from "@/components/chat-layout"
import { ChatMessage } from "@/components/chat-message"
import { ChatInput } from "@/components/chat-input"
import { ModeSelector } from "@/components/mode-selector"
import { ThemeSwitcher } from "@/components/theme-switcher"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Card, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { FileText, Scale, MessageCircle } from "lucide-react"

const modeLabels = {
  procedure: { label: "Thu tuc hanh chinh", icon: FileText, color: "bg-blue-500" },
  legal: { label: "Tu van phap luat", icon: Scale, color: "bg-emerald-500" },
  normal: { label: "Chat thong thuong", icon: MessageCircle, color: "bg-slate-500" },
}

const suggestionCards = [
  {
    doctype: "procedure" as const,
    title: "Giai dap thu tuc hanh chinh",
    description: "Huong dan cac thu tuc dang ky, cap phep va giay to",
    icon: FileText,
    color: "from-blue-500/10 to-blue-600/10 hover:from-blue-500/20 hover:to-blue-600/20",
    borderColor: "border-blue-500/30",
  },
  {
    doctype: "legal" as const,
    title: "Tu van phap luat",
    description: "Giai dap thac mac ve luat phap va quyen loi",
    icon: Scale,
    color: "from-emerald-500/10 to-emerald-600/10 hover:from-emerald-500/20 hover:to-emerald-600/20",
    borderColor: "border-emerald-500/30",
  },
  {
    doctype: "normal" as const,
    title: "Chat thong thuong",
    description: "Tro chuyen va hoi dap thong tin chung",
    icon: MessageCircle,
    color: "from-slate-500/10 to-slate-600/10 hover:from-slate-500/20 hover:to-slate-600/20",
    borderColor: "border-slate-500/30",
  },
]

const examplePrompts = {
  procedure: [
    "Lam the nao de dang ky khai sinh cho tre?",
    "Thu tuc xin cap ho chieu moi?",
    "Cach dang ky ket hon tai Viet Nam?",
  ],
  legal: [
    "Quyen loi nguoi lao dong khi bi sa thai?",
    "Thu tuc khieu nai quyet dinh hanh chinh?",
    "Luat dat dai quy dinh ve quyen su dung?",
  ],
  normal: [
    "Thoi tiet hom nay the nao?",
    "Goi y mon an cho bua toi",
    "Cach hoc tieng Anh hieu qua?",
  ],
}

export default function ChatPage() {
  const {
    selectedDoctype,
    messages,
    isStreaming,
    isLoading,
    setDoctype,
    sendMessage,
    createNewChat,
    finishStreaming,
  } = useChatStore()

  const scrollRef = useRef<HTMLDivElement>(null)
  const modeInfo = modeLabels[selectedDoctype]

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [messages])

  const handleSelectMode = (doctype: typeof selectedDoctype) => {
    setDoctype(doctype)
  }

  const handleSend = (content: string) => {
    sendMessage(content)
  }

  const handlePromptClick = (prompt: string) => {
    handleSend(prompt)
  }

  const handleStop = () => {
    finishStreaming()
  }

  return (
    <ChatLayout
      headerContent={
        <div className="flex w-full items-center gap-3">
          <Badge variant="secondary" className={`${modeInfo.color} text-white`}>
            <modeInfo.icon className="mr-1 h-3 w-3" />
            {modeInfo.label}
          </Badge>
          <ModeSelector />
          <div className="ml-auto">
            <ThemeSwitcher />
          </div>
        </div>
      }
    >
      <div className="flex flex-1 flex-col overflow-hidden">
        <ScrollArea ref={scrollRef} className="flex-1 pb-28">
          <div className="mx-auto max-w-4xl px-4 lg:px-6">
            {messages.length === 0 ? (
              <div className="flex min-h-[calc(100vh-12rem)] flex-col items-center justify-center py-8">
                <h2 className="mb-2 text-center text-2xl font-semibold text-foreground">
                  Xin chao! Toi co the giup gi cho ban?
                </h2>
                <p className="mb-8 text-center text-muted-foreground">
                  Chon mot chu de ben duoi hoac nhap cau hoi cua ban
                </p>
                
                <div className="grid w-full gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  {suggestionCards.map((card) => (
                    <Card
                      key={card.doctype}
                      className={`cursor-pointer border ${card.borderColor} bg-gradient-to-br ${card.color} transition-all duration-200 hover:scale-[1.02]`}
                      onClick={() => handleSelectMode(card.doctype)}
                    >
                      <CardHeader className="p-4">
                        <div className="mb-2 flex h-10 w-10 items-center justify-center rounded-lg bg-background/80">
                          <card.icon className="h-5 w-5 text-foreground" />
                        </div>
                        <CardTitle className="text-base">{card.title}</CardTitle>
                        <CardDescription className="text-sm">
                          {card.description}
                        </CardDescription>
                      </CardHeader>
                    </Card>
                  ))}
                </div>

                {selectedDoctype !== "normal" && (
                  <div className="mt-8 w-full">
                    <h3 className="mb-4 text-center text-sm font-medium text-muted-foreground">
                      Cau hoi mau cho {modeInfo.label}
                    </h3>
                    <div className="flex flex-wrap justify-center gap-2">
                      {examplePrompts[selectedDoctype].map((prompt, index) => (
                        <Button
                          key={index}
                          variant="outline"
                          size="sm"
                          className="text-xs"
                          onClick={() => handlePromptClick(prompt)}
                        >
                          {prompt}
                        </Button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="py-4">
                {messages.map((message, index) => (
                  <ChatMessage
                    key={message.id}
                    role={message.role}
                    content={message.content}
                    isStreaming={isStreaming && index === messages.length - 1 && message.role === "assistant"}
                  />
                ))}
                {isLoading && (
                  <ChatMessage
                    role="assistant"
                    content=""
                    isStreaming={true}
                  />
                )}
              </div>
            )}
          </div>
        </ScrollArea>
        <div className="shrink-0 border-t border-border bg-background p-4 sticky bottom-0 z-10">
          <div className="mx-auto max-w-4xl">
            <ChatInput 
              onSend={handleSend} 
              onStop={handleStop}
              disabled={isLoading}
              isStreaming={isStreaming} 
            />
          </div>
        </div>
      </div>
    </ChatLayout>
  )
}
