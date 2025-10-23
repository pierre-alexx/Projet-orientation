import { openai } from './client'

export async function generateChatResponse(messages: any[]) {
  const response = await openai.chat.completions.create({
    model: 'gpt-4',
    messages,
    temperature: 0.7,
  })
  
  return response.choices[0].message.content
}
