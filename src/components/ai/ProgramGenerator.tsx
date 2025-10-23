'use client'

import { useState } from 'react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export default function ProgramGenerator() {
  const [isGenerating, setIsGenerating] = useState(false)
  const [program, setProgram] = useState<string | null>(null)
  const [interests, setInterests] = useState('')
  const [goals, setGoals] = useState('')
  const [level, setLevel] = useState('')

  const handleGenerateProgram = async () => {
    if (!interests.trim() || !goals.trim() || !level.trim()) return

    setIsGenerating(true)
    
    // Simulate program generation - will be replaced with real API call
    setTimeout(() => {
      setProgram(`
        Programme d'orientation personnalisé
        
        Profil analysé :
        - Niveau : ${level}
        - Intérêts : ${interests}
        - Objectifs : ${goals}
        
        Recommandations :
        1. Explorer les métiers liés à vos intérêts
        2. Consulter les formations correspondantes
        3. Rencontrer des professionnels du secteur
        4. Faire des stages de découverte
        
        Prochaines étapes :
        - Rechercher des établissements
        - Préparer les dossiers d'inscription
        - Planifier des visites
      `)
      setIsGenerating(false)
    }, 3000)
  }

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Générateur de programme d'orientation</CardTitle>
          <CardDescription>
            Créez un programme personnalisé basé sur vos intérêts et objectifs
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="level">Niveau d'études actuel</Label>
            <Input
              id="level"
              value={level}
              onChange={(e) => setLevel(e.target.value)}
              placeholder="Ex: Terminale, Première, Seconde..."
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="interests">Vos centres d'intérêt</Label>
            <Input
              id="interests"
              value={interests}
              onChange={(e) => setInterests(e.target.value)}
              placeholder="Ex: Sciences, Arts, Commerce, Informatique..."
            />
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="goals">Vos objectifs professionnels</Label>
            <Input
              id="goals"
              value={goals}
              onChange={(e) => setGoals(e.target.value)}
              placeholder="Ex: Devenir ingénieur, médecin, artiste..."
            />
          </div>
          
          <Button 
            onClick={handleGenerateProgram}
            disabled={isGenerating || !interests.trim() || !goals.trim() || !level.trim()}
            className="w-full"
          >
            {isGenerating ? 'Génération en cours...' : 'Générer mon programme'}
          </Button>
        </CardContent>
      </Card>

      {program && (
        <Card>
          <CardHeader>
            <CardTitle>Votre programme d'orientation</CardTitle>
            <CardDescription>
              Programme généré le {new Date().toLocaleDateString('fr-FR')}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="whitespace-pre-line text-sm text-gray-700">
              {program}
            </div>
            <div className="mt-4 flex space-x-2">
              <Button variant="outline" size="sm">
                Sauvegarder
              </Button>
              <Button variant="outline" size="sm">
                Partager
              </Button>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  )
}
