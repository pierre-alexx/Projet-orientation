'use client'

import { useState, useEffect } from 'react'
import { User } from '@supabase/supabase-js'
import { supabase } from '@/lib/supabase/client'
import { useDevAuth } from './useDevAuth'

export function useAuth() {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const devAuth = useDevAuth()

  useEffect(() => {
    // Use dev auth if in dev mode
    if (devAuth.isDevMode) {
      setUser(devAuth.user as User)
      setLoading(devAuth.loading)
      return
    }

    const getUser = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      setUser(user)
      setLoading(false)
    }

    getUser()

    const { data: { subscription } } = supabase.auth.onAuthStateChange(
      (event, session) => {
        setUser(session?.user ?? null)
        setLoading(false)
      }
    )

    return () => subscription.unsubscribe()
  }, [devAuth.isDevMode, devAuth.user, devAuth.loading])

  const signOut = async () => {
    if (devAuth.isDevMode) {
      devAuth.signOut()
      return
    }
    await supabase.auth.signOut()
  }

  return { user, loading, signOut }
}
