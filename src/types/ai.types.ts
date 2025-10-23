export interface ChatMessage {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  metadata?: Record<string, any>
  created_at: string
}

export interface ChatSession {
  id: string
  user_id: string
  title: string
  created_at: string
  updated_at: string
}

export interface Program {
  id: string
  user_id: string
  title: string
  description: string
  content: Record<string, any>
  status: 'draft' | 'active' | 'completed'
  created_at: string
  updated_at: string
}
