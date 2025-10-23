'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import SubscriptionStatus from '@/components/payment/SubscriptionStatus'

export default function ProfilePage() {
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState({
    fullName: 'Jean Dupont',
    email: 'jean.dupont@example.com',
    phone: '+33 6 12 34 56 78'
  })

  const handleSave = () => {
    // In a real app, this would save to Supabase
    console.log('Saving profile:', formData)
    setIsEditing(false)
  }

  const handleManageSubscription = () => {
    // In a real app, this would redirect to Stripe Customer Portal
    console.log('Redirecting to Stripe Customer Portal')
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mon profil</h1>
        <p className="text-gray-600">Gérez vos informations personnelles et votre abonnement</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Profile Information */}
        <Card>
          <CardHeader>
            <CardTitle>Informations personnelles</CardTitle>
            <CardDescription>
              Mettez à jour vos informations de profil
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="fullName">Nom complet</Label>
              <Input
                id="fullName"
                value={formData.fullName}
                onChange={(e) => setFormData(prev => ({ ...prev, fullName: e.target.value }))}
                disabled={!isEditing}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                value={formData.email}
                onChange={(e) => setFormData(prev => ({ ...prev, email: e.target.value }))}
                disabled={!isEditing}
              />
            </div>
            
            <div className="space-y-2">
              <Label htmlFor="phone">Téléphone</Label>
              <Input
                id="phone"
                value={formData.phone}
                onChange={(e) => setFormData(prev => ({ ...prev, phone: e.target.value }))}
                disabled={!isEditing}
              />
            </div>

            <div className="flex space-x-2 pt-4">
              {isEditing ? (
                <>
                  <Button onClick={handleSave}>Enregistrer</Button>
                  <Button variant="outline" onClick={() => setIsEditing(false)}>
                    Annuler
                  </Button>
                </>
              ) : (
                <Button onClick={() => setIsEditing(true)}>
                  Modifier
                </Button>
              )}
            </div>
          </CardContent>
        </Card>

        {/* Subscription Status */}
        <SubscriptionStatus
          plan="yearly"
          status="active"
          currentPeriodEnd="2024-12-31"
          onManageSubscription={handleManageSubscription}
        />
      </div>

      {/* Account Statistics */}
      <Card>
        <CardHeader>
          <CardTitle>Statistiques de votre compte</CardTitle>
          <CardDescription>
            Votre activité sur la plateforme
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">12</div>
              <div className="text-sm text-gray-600">Ressources consultées</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">8</div>
              <div className="text-sm text-gray-600">Sessions IA</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-purple-600">3</div>
              <div className="text-sm text-gray-600">Programmes créés</div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Account Actions */}
      <Card>
        <CardHeader>
          <CardTitle>Actions du compte</CardTitle>
          <CardDescription>
            Gérer votre compte et vos préférences
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between py-2">
            <div>
              <h4 className="font-medium">Changer le mot de passe</h4>
              <p className="text-sm text-gray-600">Mettez à jour votre mot de passe</p>
            </div>
            <Button variant="outline" size="sm">
              Modifier
            </Button>
          </div>
          
          <div className="flex items-center justify-between py-2">
            <div>
              <h4 className="font-medium">Télécharger mes données</h4>
              <p className="text-sm text-gray-600">Exportez toutes vos données personnelles</p>
            </div>
            <Button variant="outline" size="sm">
              Télécharger
            </Button>
          </div>
          
          <div className="flex items-center justify-between py-2">
            <div>
              <h4 className="font-medium text-red-600">Supprimer le compte</h4>
              <p className="text-sm text-gray-600">Supprimer définitivement votre compte</p>
            </div>
            <Button variant="destructive" size="sm">
              Supprimer
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
