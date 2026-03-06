import { create } from 'zustand'

export type Doctype = 'procedure' | 'legal' | 'normal'

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  createdAt: Date
}

export interface Conversation {
  id: string
  title: string
  doctype: Doctype
  messages: Message[]
  createdAt: Date
  updatedAt: Date
}

interface ChatStore {
  // State
  selectedDoctype: Doctype
  conversations: Conversation[]
  activeConversationId: string | null
  messages: Message[]
  inputValue: string
  isStreaming: boolean
  isLoading: boolean

  // Actions
  setDoctype: (doctype: Doctype) => void
  createNewChat: () => void
  selectConversation: (id: string) => void
  setInputValue: (value: string) => void
  sendMessage: (content: string) => void
  appendStreamingChunk: (chunk: string) => void
  finishStreaming: () => void
  switchMode: (doctype: Doctype) => void
  deleteConversation: (id: string) => void
}

const generateId = () => Math.random().toString(36).substring(2, 15)

const generateTitle = (content: string) => {
  return content.length > 30 ? content.substring(0, 30) + '...' : content
}

export const useChatStore = create<ChatStore>((set, get) => ({
  // Initial state
  selectedDoctype: 'normal',
  conversations: [],
  activeConversationId: null,
  messages: [],
  inputValue: '',
  isStreaming: false,
  isLoading: false,

  // Actions
  setDoctype: (doctype) => set({ selectedDoctype: doctype }),

  createNewChat: () => {
    const { selectedDoctype } = get()
    const newConversation: Conversation = {
      id: generateId(),
      title: 'Cuoc tro chuyen moi',
      doctype: selectedDoctype,
      messages: [],
      createdAt: new Date(),
      updatedAt: new Date(),
    }
    set((state) => ({
      conversations: [newConversation, ...state.conversations],
      activeConversationId: newConversation.id,
      messages: [],
    }))
  },

  selectConversation: (id) => {
    const { conversations } = get()
    const conversation = conversations.find((c) => c.id === id)
    if (conversation) {
      set({
        activeConversationId: id,
        messages: conversation.messages,
        selectedDoctype: conversation.doctype,
      })
    }
  },

  setInputValue: (value) => set({ inputValue: value }),

  sendMessage: (content) => {
    const { activeConversationId, conversations, selectedDoctype } = get()
    
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      createdAt: new Date(),
    }

    // If no active conversation, create one
    if (!activeConversationId) {
      const newConversation: Conversation = {
        id: generateId(),
        title: generateTitle(content),
        doctype: selectedDoctype,
        messages: [userMessage],
        createdAt: new Date(),
        updatedAt: new Date(),
      }
      set({
        conversations: [newConversation, ...conversations],
        activeConversationId: newConversation.id,
        messages: [userMessage],
        inputValue: '',
        isLoading: true,
      })
    } else {
      // Add message to existing conversation
      set((state) => ({
        messages: [...state.messages, userMessage],
        conversations: state.conversations.map((c) =>
          c.id === activeConversationId
            ? {
                ...c,
                messages: [...c.messages, userMessage],
                title: c.messages.length === 0 ? generateTitle(content) : c.title,
                updatedAt: new Date(),
              }
            : c
        ),
        inputValue: '',
        isLoading: true,
      }))
    }

    // Simulate assistant response (mock logic)
    setTimeout(() => {
      const assistantMessage: Message = {
        id: generateId(),
        role: 'assistant',
        content: '',
        createdAt: new Date(),
      }
      set((state) => ({
        messages: [...state.messages, assistantMessage],
        isLoading: false,
        isStreaming: true,
      }))

      // Simulate streaming
      const mockResponse = getMockResponse(selectedDoctype, content)
      let index = 0
      const interval = setInterval(() => {
        if (index < mockResponse.length) {
          get().appendStreamingChunk(mockResponse[index])
          index++
        } else {
          clearInterval(interval)
          get().finishStreaming()
        }
      }, 40)
    }, 500)
  },

  appendStreamingChunk: (chunk) => {
    const { activeConversationId } = get()
    set((state) => {
      const updatedMessages = [...state.messages]
      const lastMessage = updatedMessages[updatedMessages.length - 1]
      if (lastMessage && lastMessage.role === 'assistant') {
        lastMessage.content += chunk
      }
      return {
        messages: updatedMessages,
        conversations: state.conversations.map((c) =>
          c.id === activeConversationId
            ? { ...c, messages: updatedMessages, updatedAt: new Date() }
            : c
        ),
      }
    })
  },

  finishStreaming: () => set({ isStreaming: false }),

  switchMode: (doctype) => {
    set({ selectedDoctype: doctype })
  },

  deleteConversation: (id) => {
    set((state) => {
      const newConversations = state.conversations.filter((c) => c.id !== id)
      const wasActive = state.activeConversationId === id
      return {
        conversations: newConversations,
        activeConversationId: wasActive ? null : state.activeConversationId,
        messages: wasActive ? [] : state.messages,
      }
    })
  },
}))

// Mock response generator
function getMockResponse(doctype: Doctype, question: string): string {
  const responses: Record<Doctype, string[]> = {
    procedure: [
      'De thuc hien thu tuc nay, ban can chuan bi cac giay to sau:\n\n',
      '1. Don de nghi (theo mau)\n',
      '2. CMND/CCCD ban sao cong chung\n',
      '3. Ho khau ban sao\n',
      '4. Cac giay to lien quan khac\n\n',
      'Thoi gian xu ly: 5-7 ngay lam viec.\n',
      'Le phi: Theo quy dinh hien hanh.',
    ],
    legal: [
      'Theo quy dinh cua phap luat Viet Nam hien hanh:\n\n',
      'Can cu Dieu 15 Luat Dan su 2015, ',
      'van de ban neu ra duoc quy dinh nhu sau:\n\n',
      '- Quyen va nghia vu cua cac ben duoc bao dam theo phap luat\n',
      '- Moi tranh chap se duoc giai quyet tai co quan co tham quyen\n\n',
      'Ban nen tham khao them y kien cua luat su de duoc tu van cu the hon.',
    ],
    normal: [
      'Cam on ban da dat cau hoi!\n\n',
      'Toi se co gang tra loi mot cach chi tiet nhat.\n\n',
      `Ve van de "${question.substring(0, 50)}${question.length > 50 ? '...' : ''}":\n\n`,
      'Day la mot chu de thu vi. ',
      'Ban co the cung cap them thong tin de toi ho tro tot hon khong?',
    ],
  }

  return responses[doctype].join('')
}

// Backward compatibility alias
export const doctype = 'selectedDoctype'
