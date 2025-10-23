import { useState } from 'react'

export function useChat() {
  const [messages, setMessages] = useState([])
  const [loading, setLoading] = useState(false)

  const sendMessage = async (message: string) => {
    setLoading(true)
    // Chat logic will be implemented later
    setLoading(false)
  }

  return { messages, loading, sendMessage }
}
