'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

export default function DevBanner() {
  const [isVisible, setIsVisible] = useState(true)

  if (process.env.NODE_ENV !== 'development' || process.env.BYPASS_AUTH !== 'true') {
    return null
  }

  if (!isVisible) return null

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-yellow-100 border-b border-yellow-300 p-4">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        <div className="flex items-center space-x-3">
          <Badge variant="outline" className="bg-yellow-200 text-yellow-800">
            DEV MODE
          </Badge>
          <div>
            <h3 className="font-semibold text-yellow-800">Mode Développement Activé</h3>
            <p className="text-sm text-yellow-700">
              L'authentification est bypassée. Vous pouvez accéder à toutes les pages.
            </p>
          </div>
        </div>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => setIsVisible(false)}
          className="text-yellow-700 hover:text-yellow-800"
        >
          ✕
        </Button>
      </div>
    </div>
  )
}
