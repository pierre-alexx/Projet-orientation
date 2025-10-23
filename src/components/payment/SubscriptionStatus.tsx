'use client'

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'

interface SubscriptionStatusProps {
  plan: 'monthly' | 'yearly'
  status: 'active' | 'canceled' | 'past_due'
  currentPeriodEnd: string
  onManageSubscription: () => void
}

export default function SubscriptionStatus({
  plan,
  status,
  currentPeriodEnd,
  onManageSubscription
}: SubscriptionStatusProps) {
  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active':
        return 'bg-green-100 text-green-800'
      case 'canceled':
        return 'bg-red-100 text-red-800'
      case 'past_due':
        return 'bg-yellow-100 text-yellow-800'
      default:
        return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'active':
        return 'Actif'
      case 'canceled':
        return 'Annulé'
      case 'past_due':
        return 'En retard'
      default:
        return 'Inconnu'
    }
  }

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('fr-FR', {
      year: 'numeric',
      month: 'long',
      day: 'numeric'
    })
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Statut de votre abonnement</CardTitle>
        <CardDescription>
          Gérez votre abonnement et vos informations de facturation
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-medium">Plan {plan === 'monthly' ? 'Mensuel' : 'Annuel'}</p>
            <p className="text-sm text-gray-500">
              Renouvelé le {formatDate(currentPeriodEnd)}
            </p>
          </div>
          <Badge className={getStatusColor(status)}>
            {getStatusText(status)}
          </Badge>
        </div>
        
        <div className="pt-4 border-t">
          <Button onClick={onManageSubscription} className="w-full">
            Gérer mon abonnement
          </Button>
        </div>
      </CardContent>
    </Card>
  )
}
