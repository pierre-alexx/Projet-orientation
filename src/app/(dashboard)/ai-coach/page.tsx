'use client'

import { useState } from 'react'
import ChatInterface from '@/components/ai/ChatInterface'
import ProgramGenerator from '@/components/ai/ProgramGenerator'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'

export default function AICoachPage() {
  const [activeTab, setActiveTab] = useState<'chat' | 'program'>('chat')

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Votre conseillère IA</h1>
        <p className="text-gray-600">Interagissez avec votre conseillère d'orientation personnalisée</p>
      </div>

      {/* Tab Navigation */}
      <div className="flex space-x-1 bg-gray-100 p-1 rounded-lg w-fit">
        <Button
          variant={activeTab === 'chat' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('chat')}
          className="px-6"
        >
          💬 Conversation
        </Button>
        <Button
          variant={activeTab === 'program' ? 'default' : 'ghost'}
          onClick={() => setActiveTab('program')}
          className="px-6"
        >
          📋 Programme
        </Button>
      </div>

      {/* Chat Interface */}
      {activeTab === 'chat' && (
        <Card className="h-[600px]">
          <CardHeader>
            <CardTitle>Conversation avec votre conseillère</CardTitle>
            <CardDescription>
              Posez vos questions sur l'orientation et obtenez des conseils personnalisés
            </CardDescription>
          </CardHeader>
          <CardContent className="h-[calc(100%-80px)] p-0">
            <ChatInterface />
          </CardContent>
        </Card>
      )}

      {/* Program Generator */}
      {activeTab === 'program' && (
        <ProgramGenerator />
      )}

      {/* Quick Tips */}
      <Card>
        <CardHeader>
          <CardTitle>💡 Conseils pour bien utiliser votre conseillère IA</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Pour la conversation :</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Soyez précis dans vos questions</li>
                <li>• Mentionnez vos intérêts et objectifs</li>
                <li>• N'hésitez pas à demander des clarifications</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-gray-900 mb-2">Pour le programme :</h4>
              <ul className="space-y-1 text-gray-600">
                <li>• Remplissez tous les champs</li>
                <li>• Soyez honnête sur vos préférences</li>
                <li>• Le programme s'adapte à vos réponses</li>
              </ul>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
