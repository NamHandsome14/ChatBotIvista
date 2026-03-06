import type { Doctype, Message } from '@/lib/store/use-chat-store'

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000'

export interface QueryRequest {
  question: string
  doctype: Doctype
}

export interface QueryResponse {
  answer: string
  sources?: Source[]
}

export interface Source {
  id: string
  title: string
  content: string
  url?: string
  type: 'law' | 'procedure' | 'document'
}

export interface StreamCallbacks {
  onChunk: (chunk: string) => void
  onComplete: (fullResponse: string) => void
  onError: (error: Error) => void
}

/**
 * Send a query to the FastAPI backend
 * POST /v1/query
 */
export async function sendQuery(request: QueryRequest): Promise<QueryResponse> {
  const response = await fetch(`${API_BASE_URL}/v1/query`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(request),
  })

  if (!response.ok) {
    throw new Error(`API error: ${response.status} ${response.statusText}`)
  }

  return response.json()
}

/**
 * Send a streaming query to the FastAPI backend
 * POST /v1/query/stream
 */
export async function sendStreamingQuery(
  request: QueryRequest,
  callbacks: StreamCallbacks
): Promise<void> {
  try {
    const response = await fetch(`${API_BASE_URL}/v1/query/stream`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(request),
    })

    if (!response.ok) {
      throw new Error(`API error: ${response.status} ${response.statusText}`)
    }

    const reader = response.body?.getReader()
    if (!reader) {
      throw new Error('No response body')
    }

    const decoder = new TextDecoder()
    let fullResponse = ''

    while (true) {
      const { done, value } = await reader.read()
      
      if (done) {
        callbacks.onComplete(fullResponse)
        break
      }

      const chunk = decoder.decode(value, { stream: true })
      fullResponse += chunk
      callbacks.onChunk(chunk)
    }
  } catch (error) {
    callbacks.onError(error instanceof Error ? error : new Error('Unknown error'))
  }
}

/**
 * Format messages for API request
 */
export function formatMessagesForApi(messages: Message[]): Array<{
  role: 'user' | 'assistant'
  content: string
}> {
  return messages.map((msg) => ({
    role: msg.role,
    content: msg.content,
  }))
}

/**
 * Get available modes/doctypes
 */
export function getAvailableModes(): Array<{
  value: Doctype
  label: string
  description: string
}> {
  return [
    {
      value: 'procedure',
      label: 'Thu tuc hanh chinh',
      description: 'Huong dan cac thu tuc dang ky, cap phep va giay to',
    },
    {
      value: 'legal',
      label: 'Tu van phap luat',
      description: 'Giai dap thac mac ve luat phap va quyen loi',
    },
    {
      value: 'normal',
      label: 'Chat thong thuong',
      description: 'Tro chuyen va hoi dap thong tin chung',
    },
  ]
}

/**
 * Health check for the API
 */
export async function checkApiHealth(): Promise<boolean> {
  try {
    const response = await fetch(`${API_BASE_URL}/health`, {
      method: 'GET',
    })
    return response.ok
  } catch {
    return false
  }
}
