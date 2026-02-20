import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { feeling } = await req.json();
    
    if (!feeling || feeling.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'Sentimento é obrigatório' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY not configured');
      throw new Error('AI service not configured');
    }

    console.log('Processing feeling:', feeling.substring(0, 100) + '...');

    const systemPrompt = `Você é um conselheiro espiritual cristão compassivo e sábio.
Quando alguém compartilhar como está se sentindo, você deve criar uma resposta personalizada com:

1. **prayer**: Uma oração bonita e personalizada (4-6 frases) que aborda diretamente o sentimento da pessoa. Deve ser reconfortante, cheia de fé e terminar com "Amém".

2. **verse**: O texto completo de um versículo bíblico que se encaixa PERFEITAMENTE no contexto do sentimento. Apenas o texto, sem a referência.

3. **verseReference**: A referência do versículo (ex: "Filipenses 4:6", "Salmos 23:1")

4. **action**: Uma ação prática e simples (1-2 frases) que a pessoa pode fazer hoje para aplicar essa palavra em sua vida.

Responda APENAS em formato JSON válido com estas quatro chaves: prayer, verse, verseReference, action.
Seja acolhedor, empático e traga esperança. Use linguagem simples e amorosa.`;

    const response = await fetch('https://ai.gateway.lovable.dev/v1/chat/completions', {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${LOVABLE_API_KEY}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: 'google/gemini-2.5-flash',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Como estou me sentindo: ${feeling}` }
        ],
      }),
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error('AI Gateway error:', response.status, errorText);
      
      if (response.status === 429) {
        return new Response(
          JSON.stringify({ error: 'Muitas solicitações. Por favor, aguarde um momento e tente novamente.' }),
          { status: 429, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      if (response.status === 402) {
        return new Response(
          JSON.stringify({ error: 'Serviço temporariamente indisponível. Tente novamente mais tarde.' }),
          { status: 402, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
        );
      }
      
      throw new Error('AI service error');
    }

    const data = await response.json();
    const content = data.choices?.[0]?.message?.content;
    
    console.log('AI response received:', content?.substring(0, 200) + '...');

    if (!content) {
      throw new Error('Empty response from AI');
    }

    let parsedContent;
    try {
      let jsonString = content;
      if (jsonString.includes('```json')) {
        jsonString = jsonString.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      } else if (jsonString.includes('```')) {
        jsonString = jsonString.replace(/```\n?/g, '');
      }
      parsedContent = JSON.parse(jsonString.trim());
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      parsedContent = {
        prayer: 'Senhor, acalma este coração. Que Tua paz guarde a mente e o espírito. Tu és nosso refúgio e fortaleza. Amém.',
        verse: 'Não andem ansiosos por coisa alguma, mas em tudo, pela oração e súplicas, e com ação de graças, apresentem seus pedidos a Deus.',
        verseReference: 'Filipenses 4:6',
        action: 'Respire fundo e liste 3 coisas pelas quais você é grato hoje.'
      };
    }

    return new Response(
      JSON.stringify(parsedContent),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in prayer-ai function:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Erro ao processar. Por favor, tente novamente.',
        prayer: 'Senhor, acalma este coração e traz paz. Amém.',
        verse: 'Lançando sobre Ele toda a vossa ansiedade, porque Ele tem cuidado de vós.',
        verseReference: '1 Pedro 5:7',
        action: 'Respire fundo e descanse na presença de Deus.'
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
