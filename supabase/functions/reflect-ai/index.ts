import { serve } from "https://deno.land/std@0.168.0/http/server.ts";

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
};

serve(async (req) => {
  // Handle CORS preflight requests
  if (req.method === 'OPTIONS') {
    return new Response(null, { headers: corsHeaders });
  }

  try {
    const { reflection } = await req.json();
    
    if (!reflection || reflection.trim().length === 0) {
      return new Response(
        JSON.stringify({ error: 'Reflexão é obrigatória' }),
        { status: 400, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
      );
    }

    const LOVABLE_API_KEY = Deno.env.get('LOVABLE_API_KEY');
    if (!LOVABLE_API_KEY) {
      console.error('LOVABLE_API_KEY not configured');
      throw new Error('AI service not configured');
    }

    console.log('Processing reflection:', reflection.substring(0, 100) + '...');

    const systemPrompt = `Você é um conselheiro espiritual cristão compassivo e sábio. 
Sua missão é oferecer conforto, esperança e direção bíblica para pessoas que estão desabafando seus problemas e sentimentos.

Quando alguém compartilhar seu desabafo, você deve responder com:

1. **versiculo**: Um versículo bíblico que se encaixa PERFEITAMENTE no contexto do problema ou sentimento compartilhado. Inclua a referência (ex: "João 3:16").

2. **reflexao**: Uma breve reflexão (2-3 frases) conectando o versículo com a situação da pessoa, oferecendo conforto e esperança.

3. **oracao**: Uma oração curta e personalizada (3-4 frases) baseada no que a pessoa compartilhou.

Responda APENAS em formato JSON válido com estas três chaves: versiculo, reflexao, oracao.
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
          { role: 'user', content: `Meu desabafo: ${reflection}` }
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

    // Parse JSON from the response (handle markdown code blocks if present)
    let parsedContent;
    try {
      let jsonString = content;
      // Remove markdown code blocks if present
      if (jsonString.includes('```json')) {
        jsonString = jsonString.replace(/```json\n?/g, '').replace(/```\n?/g, '');
      } else if (jsonString.includes('```')) {
        jsonString = jsonString.replace(/```\n?/g, '');
      }
      parsedContent = JSON.parse(jsonString.trim());
    } catch (parseError) {
      console.error('Failed to parse AI response:', parseError);
      // Return a fallback response
      parsedContent = {
        versiculo: '"Lançando sobre Ele toda a vossa ansiedade, porque Ele tem cuidado de vós." - 1 Pedro 5:7',
        reflexao: 'Deus ouviu seu coração. Ele está ao seu lado em cada momento, cuidando de você com amor infinito.',
        oracao: 'Senhor, obrigado por ouvir este coração que se derrama diante de Ti. Traz paz e direção. Em nome de Jesus, amém.'
      };
    }

    return new Response(
      JSON.stringify(parsedContent),
      { headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );

  } catch (error) {
    console.error('Error in reflect-ai function:', error);
    return new Response(
      JSON.stringify({ 
        error: 'Erro ao processar sua reflexão. Por favor, tente novamente.',
        versiculo: '"Lançando sobre Ele toda a vossa ansiedade, porque Ele tem cuidado de vós." - 1 Pedro 5:7',
        reflexao: 'Deus ouviu seu coração. Ele está ao seu lado em cada momento.',
        oracao: 'Senhor, obrigado por ouvir este coração. Traz paz. Amém.'
      }),
      { status: 500, headers: { ...corsHeaders, 'Content-Type': 'application/json' } }
    );
  }
});
