'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase/client'
import { useDevAuth } from './useDevAuth'

export function useSubscription() {
  const [subscription, setSubscription] = useState(null)
  const [loading, setLoading] = useState(true)
  const devAuth = useDevAuth()

  useEffect(() => {
    // Use dev subscription if in dev mode
    if (devAuth.isDevMode) {
      setSubscription(devAuth.subscription)
      setLoading(devAuth.loading)
      return
    }

    const getSubscription = async () => {
      const { data: { user } } = await supabase.auth.getUser()
      
      if (user) {
        const { data } = await supabase
          .from('subscriptions')
          .select('*')
          .eq('user_id', user.id)
          .single()
        
        setSubscription(data)
      }
      setLoading(false)
    }

    getSubscription()
  }, [devAuth.isDevMode, devAuth.subscription, devAuth.loading])

  return { subscription, loading }
}
