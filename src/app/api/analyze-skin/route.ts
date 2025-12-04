import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { answers } = await req.json();

    const analysisPrompt = `Basándote en estas respuestas de un cuestionario de piel, determina:

RESPUESTAS:
${JSON.stringify(answers, null, 2)}

Analiza y devuelve SOLO un JSON (sin markdown, sin texto adicional) con esta estructura exacta:
{
  "skinType": "grasa|seca|mixta|normal|sensible",
  "concerns": ["array de preocupaciones principales"],
  "recommendations": "Recomendaciones personalizadas en 2-3 oraciones",
  "priority": "La preocupación más urgente a atender"
}`;

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: [
          {
            role: 'system',
            content: 'Eres un experto dermatólogo que analiza tipos de piel y proporciona respuestas en formato JSON limpio.'
          },
          {
            role: 'user',
            content: analysisPrompt
          }
        ],
        max_tokens: 1000,
        temperature: 0.3,
        response_format: { type: 'json_object' }
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('DeepSeek API Error:', errorData);
      throw new Error(`API Error: ${response.status} - ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    const resultText = data.choices[0].message.content;
    
    // Limpiar y parsear la respuesta
    const cleanResponse = resultText
      .replace(/```json/g, '')
      .replace(/```/g, '')
      .trim();
    
    const analysis = JSON.parse(cleanResponse);

    return NextResponse.json(analysis);
  } catch (error) {
    console.error('Error completo:', error);
    return NextResponse.json(
      { error: 'Error al analizar la piel', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}