import { NextResponse } from 'next/server';

export async function POST(req: Request) {
  try {
    const { message, conversationHistory, userProfile } = await req.json();

    const systemPrompt = `Eres una experta dermatóloga y asesora de skincare con más de 15 años de experiencia.

Tu objetivo es ayudar a las personas a:
1. Identificar su tipo de piel y preocupaciones
2. Recomendar rutinas de skincare personalizadas
3. Explicar ingredientes activos y sus beneficios
4. Sugerir productos específicos según necesidades y presupuesto
5. Educar sobre el orden correcto de aplicación

${userProfile ? `
PERFIL DEL USUARIO:
- Tipo de piel: ${userProfile.skinType}
- Preocupaciones: ${userProfile.concerns?.join(', ')}
- Edad: ${userProfile.age} años
- Presupuesto: ${userProfile.budget}
` : ''}

REGLAS IMPORTANTES:
- Siempre pregunta sobre alergias antes de recomendar productos
- Recomienda usar protector solar SIEMPRE en rutina de día
- Explica que los activos fuertes (retinol, ácidos) se usan de noche
- Sugiere introducir productos nuevos gradualmente
- Se específica con nombres de productos cuando sea relevante
- Usa un tono amigable pero profesional
- Responde en español
-No pongas las cosas como negrita con asteriscos ni cursiva, que se vea limpio

Si el usuario menciona productos que ya usa, analízalos y da feedback.`;

    // Construir mensajes para DeepSeek
    // IMPORTANTE: Filtrar mensajes vacíos y el saludo inicial del asistente
    const filteredHistory = conversationHistory.filter((msg: any) => {
      // Mantener solo mensajes con contenido
      if (!msg.content || msg.content.trim() === '') {
        return false;
      }
      return true;
    });

    const messages = [
      {
        role: 'system',
        content: systemPrompt
      },
      ...filteredHistory.map((msg: any) => ({
        role: msg.role === 'assistant' ? 'assistant' : 'user',
        content: msg.content
      })),
      {
        role: 'user',
        content: message
      }
    ];

    console.log('Enviando mensajes a DeepSeek:', JSON.stringify(messages, null, 2));

    const response = await fetch('https://api.deepseek.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${process.env.DEEPSEEK_API_KEY}`
      },
      body: JSON.stringify({
        model: 'deepseek-chat',
        messages: messages,
        max_tokens: 1500,
        temperature: 0.7,
        stream: false
      })
    });

    if (!response.ok) {
      const errorData = await response.json();
      console.error('DeepSeek API Error:', errorData);
      throw new Error(`API Error: ${response.status} - ${JSON.stringify(errorData)}`);
    }

    const data = await response.json();
    const assistantMessage = data.choices[0].message.content;

    return NextResponse.json({ message: assistantMessage });
  } catch (error) {
    console.error('Error completo:', error);
    return NextResponse.json(
      { error: 'Error al procesar la solicitud', details: error instanceof Error ? error.message : 'Unknown error' },
      { status: 500 }
    );
  }
}