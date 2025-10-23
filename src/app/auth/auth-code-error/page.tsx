import Link from 'next/link'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function AuthCodeErrorPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen py-12">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle className="text-red-600">Erreur d'authentification</CardTitle>
          <CardDescription>
            Une erreur s'est produite lors de la connexion à votre compte
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <p className="text-sm text-gray-600">
            Le code d'authentification est invalide ou a expiré. 
            Veuillez réessayer de vous connecter.
          </p>
          <div className="flex space-x-2">
            <Link href="/login">
              <Button className="w-full">Réessayer</Button>
            </Link>
            <Link href="/">
              <Button variant="outline" className="w-full">Retour à l'accueil</Button>
            </Link>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
