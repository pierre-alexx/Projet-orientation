import { useState, useEffect } from 'react'

export function useLibrary() {
  const [documents, setDocuments] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Library logic will be implemented later
    setLoading(false)
  }, [])

  const searchDocuments = async (query: string) => {
    // Search logic will be implemented later
  }

  return { documents, loading, searchDocuments }
}
