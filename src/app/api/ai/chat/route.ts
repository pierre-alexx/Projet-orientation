import { NextRequest, NextResponse } from 'next/server'
import { createServerClient } from '@supabase/ssr'
import { Database } from '@/lib/supabase/types'
import { cookies } from 'next/headers'
import { generateChatResponse } from '@/lib/openai/chat'

export async function POST(request: NextRequest) {
  try {
    const { message, sessionId } = await request.json()

    if (!message) {
      return NextResponse.json({ error: 'Message requis' }, { status: 400 })
    }

    // Get user from Supabase
    const supabase = createServerClient<Database>(
      process.env.NEXT_PUBLIC_SUPABASE_URL!,
      process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY!,
      {
        cookies: {
          get(name: string) {
            return cookies().get(name)?.value
          },
        },
      }
    )

    const { data: { user }, error: authError } = await supabase.auth.getUser()
    
    if (authError || !user) {
      return NextResponse.json({ error: 'Non authentifié' }, { status: 401 })
    }

    // Get chat session
    let chatSessionId = sessionId
    if (!chatSessionId) {
      const { data: newSession } = await supabase
        .from('chat_sessions')
        .insert({
          user_id: user.id,
          title: 'Nouvelle conversation',
        })
        .select()
        .single()
      
      chatSessionId = newSession?.id
    }

    // Save user message
    await supabase.from('chat_messages').insert({
      session_id: chatSessionId!,
      role: 'user',
      content: message,
    })

    // Generate AI response
    const aiResponse = await generateChatResponse([
      {
        role: 'system',
        content: 'Tu es une conseillère d\'orientation IA spécialisée dans l\'aide aux élèves pour trouver leur voie. Tu es bienveillante, experte et tu utilises une approche personnalisée basée sur les intérêts et objectifs de chaque élève.'
      },
      {
        role: 'user',
        content: message
      }
    ])

    // Save AI response
    await supabase.from('chat_messages').insert({
      session_id: chatSessionId!,
      role: 'assistant',
      content: aiResponse || 'Désolé, je n\'ai pas pu générer de réponse.',
    })

    return NextResponse.json({ 
      response: aiResponse,
      sessionId: chatSessionId
    })
  } catch (error) {
    console.error('Erreur chat IA:', error)
    return NextResponse.json({ error: 'Erreur serveur' }, { status: 500 })
  }
}
