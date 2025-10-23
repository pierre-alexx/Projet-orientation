'use client'

import { useState } from 'react'
import PricingCard from '@/components/payment/PricingCard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'

export default function CheckoutPage() {
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly' | null>(null)

  const plans = [
    {
      id: 'monthly',
      title: 'Plan Mensuel',
      price: '29,99€',
      period: 'mois',
      description: 'Accès complet à la plateforme',
      features: [
        'Accès illimité à la conseillère IA',
        'Bibliothèque complète de ressources',
        'Génération de programmes personnalisés',
        'Support par email',
        'Mises à jour régulières'
      ],
      isPopular: false
    },
    {
      id: 'yearly',
      title: 'Plan Annuel',
      price: '299,99€',
      period: 'an',
      description: 'Économisez 2 mois avec l\'abonnement annuel',
      features: [
        'Tout du plan mensuel',
        'Économie de 60€ par an',
        'Accès prioritaire aux nouvelles fonctionnalités',
        'Support prioritaire',
        'Rapports d\'orientation détaillés'
      ],
      isPopular: true
    }
  ]

  const handleSelectPlan = (planId: string) => {
    setSelectedPlan(planId as 'monthly' | 'yearly')
  }

  const handleCheckout = async () => {
    if (!selectedPlan) return
    
    try {
      const response = await fetch('/api/stripe/checkout', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ plan: selectedPlan }),
      })

      const { sessionId, error } = await response.json()

      if (error) {
        console.error('Erreur checkout:', error)
        return
      }

      // Redirect to Stripe Checkout
      const stripe = (await import('@stripe/stripe-js')).loadStripe(
        process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY!
      )

      if (stripe) {
        const { error: stripeError } = await stripe.redirectToCheckout({
          sessionId,
        })

        if (stripeError) {
          console.error('Erreur Stripe:', stripeError)
        }
      }
    } catch (error) {
      console.error('Erreur checkout:', error)
    }
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Choisissez votre plan d'abonnement
          </h1>
          <p className="text-xl text-gray-600">
            Débloquez tout le potentiel de votre conseillère d'orientation IA
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
          {plans.map((plan) => (
            <PricingCard
              key={plan.id}
              title={plan.title}
              price={plan.price}
              period={plan.period}
              description={plan.description}
              features={plan.features}
              isPopular={plan.isPopular}
              onSelect={() => handleSelectPlan(plan.id)}
            />
          ))}
        </div>

        {selectedPlan && (
          <Card className="max-w-2xl mx-auto">
            <CardHeader>
              <CardTitle>Récapitulatif de votre commande</CardTitle>
              <CardDescription>
                Vérifiez les détails avant de procéder au paiement
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex justify-between items-center py-2 border-b">
                <span className="font-medium">
                  Plan {selectedPlan === 'monthly' ? 'Mensuel' : 'Annuel'}
                </span>
                <span className="font-bold">
                  {selectedPlan === 'monthly' ? '29,99€/mois' : '299,99€/an'}
                </span>
              </div>
              
              <div className="space-y-2 text-sm text-gray-600">
                <p>✅ Accès illimité à la conseillère IA</p>
                <p>✅ Bibliothèque complète de ressources</p>
                <p>✅ Génération de programmes personnalisés</p>
                <p>✅ Support client inclus</p>
                {selectedPlan === 'yearly' && (
                  <p>✅ Économie de 60€ par an</p>
                )}
              </div>

              <div className="pt-4">
                <button
                  onClick={handleCheckout}
                  className="w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-blue-700 transition-colors"
                >
                  Procéder au paiement
                </button>
              </div>

              <p className="text-xs text-gray-500 text-center">
                Paiement sécurisé par Stripe. Annulation possible à tout moment.
              </p>
            </CardContent>
          </Card>
        )}

        {/* Features Comparison */}
        <div className="mt-16">
          <h2 className="text-2xl font-bold text-center text-gray-900 mb-8">
            Pourquoi choisir notre plateforme ?
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🤖</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">IA Avancée</h3>
              <p className="text-gray-600">
                Utilisez les dernières technologies d'IA pour des conseils personnalisés
              </p>
            </div>
            <div className="text-center">
              <div className="bg-green-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">📚</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Ressources Expertes</h3>
              <p className="text-gray-600">
                Accédez à des milliers de ressources validées par des experts
              </p>
            </div>
            <div className="text-center">
              <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Personnalisation</h3>
              <p className="text-gray-600">
                Des programmes adaptés à votre profil et vos objectifs
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
