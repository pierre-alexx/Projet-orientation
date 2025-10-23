import StatsCard from '@/components/dashboard/StatsCard'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Tableau de bord</h1>
        <p className="text-gray-600">Bienvenue dans votre espace d'orientation personnalisé</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Programmes créés"
          value="3"
          description="Programmes d'orientation générés"
          icon="📋"
        />
        <StatsCard
          title="Ressources consultées"
          value="12"
          description="Documents de la bibliothèque"
          icon="📚"
        />
        <StatsCard
          title="Sessions IA"
          value="8"
          description="Conversations avec votre conseillère"
          icon="🤖"
        />
        <StatsCard
          title="Progression"
          value="75%"
          description="Avancement de votre parcours"
          icon="📈"
          trend={{ value: 15, isPositive: true }}
        />
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <Card>
          <CardHeader>
            <CardTitle>Votre conseillère IA</CardTitle>
            <CardDescription>
              Posez vos questions et obtenez des conseils personnalisés
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Notre IA analyse votre profil et vous propose des recommandations adaptées 
              à partir de notre bibliothèque de ressources expertes.
            </p>
            <Link href="/ai-coach">
              <Button className="w-full">Commencer une conversation</Button>
            </Link>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Bibliothèque de ressources</CardTitle>
            <CardDescription>
              Explorez notre collection de guides et documents d'orientation
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-gray-600 mb-4">
              Accédez à des milliers de ressources validées par des experts : 
              guides métiers, formations, témoignages, et bien plus.
            </p>
            <Link href="/library">
              <Button variant="outline" className="w-full">Explorer la bibliothèque</Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Activity */}
      <Card>
        <CardHeader>
          <CardTitle>Activité récente</CardTitle>
          <CardDescription>
            Vos dernières interactions avec la plateforme
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-blue-600 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Nouveau programme généré</p>
                <p className="text-sm text-gray-500">Orientation Sciences - il y a 2 heures</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-green-600 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Ressource consultée</p>
                <p className="text-sm text-gray-500">Guide des métiers du numérique - il y a 1 jour</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="w-2 h-2 bg-purple-600 rounded-full"></div>
              <div className="flex-1">
                <p className="text-sm font-medium">Session IA terminée</p>
                <p className="text-sm text-gray-500">Discussion sur les études supérieures - il y a 2 jours</p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
