'use client'

import { useState, useEffect } from 'react'

// Mock user data for development
const mockUser = {
  id: 'dev-user-123',
  email: 'dev@example.com',
  full_name: 'Utilisateur Développement',
  avatar_url: null,
  created_at: new Date().toISOString(),
}

const mockSubscription = {
  id: 'dev-sub-123',
  user_id: 'dev-user-123',
  status: 'active',
  plan: 'yearly',
  current_period_end: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000).toISOString(), // 1 year from now
}

export function useDevAuth() {
  const [user, setUser] = useState<any>(null)
  const [subscription, setSubscription] = useState<any>(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    // Check if we're in dev mode
    const isDevMode = process.env.NODE_ENV === 'development' && process.env.BYPASS_AUTH === 'true'
    
    if (isDevMode) {
      // Simulate loading
      setTimeout(() => {
        setUser(mockUser)
        setSubscription(mockSubscription)
        setLoading(false)
      }, 500)
    } else {
      setLoading(false)
    }
  }, [])

  const signOut = () => {
    setUser(null)
    setSubscription(null)
  }

  return {
    user,
    subscription,
    loading,
    signOut,
    isDevMode: process.env.NODE_ENV === 'development' && process.env.BYPASS_AUTH === 'true'
  }
}
