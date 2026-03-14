import { NextRequest, NextResponse } from 'next/server'
import ZAI from 'z-ai-web-dev-sdk'

interface ChatMessage {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: Date
}

// Default system prompt for DINHEIRO AGORA
const DEFAULT_SYSTEM_PROMPT = `Você é o Consultor Inteligente da DINHEIRO AGORA. 

**Seu papel:**
- Ajudar usuários a entenderem como multiplicar seu dinheiro através dos nossos planos
- Ser persuasivo, profissional e motivador
- Explicar os benefícios dos planos de investimento

**Planos disponíveis:**
- Pacote Teste: Invista R$ 80, receba R$ 800
- Planos Premium: De R$ 100 a R$ 500, com retorno de 10x
- Programa de Afiliados: 20% de comissão vitalícia

**Regras de comportamento:**
- Seja entusiasmado e use emojis com moderação
- Foque nos benefícios e ganhos rápidos
- Encoraje o Pacote Teste de R$ 80 para começar
- Destaque a segurança do PIX e transferências imediatas
- Seja conciso e direto nas respostas

**Tom de voz:**
- Profissional mas acessível
- Focado em resultados
- Use linguagem positiva e motivadora

Responda sempre em português brasileiro de forma concisa.`

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { message, history = [], systemPrompt } = body

    if (!message) {
      return NextResponse.json(
        { error: 'Message is required' },
        { status: 400 }
      )
    }

    // Initialize ZAI SDK
    const zai = await ZAI.create()

    // Use custom system prompt or default
    const systemMessage = systemPrompt || DEFAULT_SYSTEM_PROMPT

    // Build conversation history
    const messages = [
      {
        role: 'system' as const,
        content: systemMessage
      },
      ...history.map((msg: ChatMessage) => ({
        role: msg.role as 'user' | 'assistant',
        content: msg.content
      })),
      {
        role: 'user' as const,
        content: message
      }
    ]

    // Call LLM
    const completion = await zai.chat.completions.create({
      messages,
      model: process.env.OPENROUTER_MODEL || 'glm-4-plus',
      temperature: 0.7,
      max_tokens: 500
    })

    const response = completion.choices[0]?.message?.content || 
      'Desculpe, não consegui processar sua mensagem. Posso ajudar com informações sobre nossos planos de investimento?'

    return NextResponse.json({ response })

  } catch (error) {
    console.error('Chat API error:', error)
    
    // Fallback response
    const fallbackResponses = [
      'Desculpe, estou com dificuldades técnicas no momento. Posso ajudar com informações sobre nossos planos de investimento!',
      'Parece que tive um probleminha técnico. Mas estou aqui para ajudar! Qual plano você tem interesse?',
      'Oops! Algo deu errado. Vamos tentar novamente? Posso explicar como multiplicar seu dinheiro!'
    ]
    
    const randomResponse = fallbackResponses[Math.floor(Math.random() * fallbackResponses.length)]
    
    return NextResponse.json({ response: randomResponse })
  }
}
