import React, { useState } from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { PrayerHandsIcon } from '@/components/icons/FaithIcons';
import { Sparkles, Heart, BookOpen, ArrowRight, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

interface PrayerResponse {
  prayer: string;
  verse: string;
  verseReference: string;
  action: string;
}

const PrayerTool = () => {
  const [feeling, setFeeling] = useState('');
  const [response, setResponse] = useState<PrayerResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async () => {
    if (!feeling.trim()) return;
    
    setIsLoading(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('prayer-ai', {
        body: { feeling: feeling.trim() }
      });

      if (error) {
        console.error('Error calling prayer-ai:', error);
        toast.error('Erro ao gerar oração. Tente novamente.');
        setIsLoading(false);
        return;
      }

      if (data.error && !data.prayer) {
        toast.error(data.error);
        setIsLoading(false);
        return;
      }

      setResponse({
        prayer: data.prayer,
        verse: data.verse,
        verseReference: data.verseReference,
        action: data.action
      });
    } catch (err) {
      console.error('Unexpected error:', err);
      toast.error('Erro inesperado. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setFeeling('');
    setResponse(null);
  };

  return (
    <div className="space-y-6">
      {!response ? (
        <Card variant="divine" className="overflow-hidden">
          <CardContent className="p-6 md:p-8">
            <div className="text-center mb-8">
              <div className="w-16 h-16 rounded-2xl gradient-divine flex items-center justify-center mx-auto mb-4 shadow-divine">
                <PrayerHandsIcon className="w-8 h-8 text-primary-foreground" />
              </div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-foreground mb-2">
                Como você está se sentindo?
              </h2>
              <p className="text-muted-foreground">
                Compartilhe o que está no seu coração e receba uma oração personalizada.
              </p>
            </div>

            <div className="space-y-4">
              <Textarea
                placeholder="Estou me sentindo ansioso sobre o futuro..."
                value={feeling}
                onChange={(e) => setFeeling(e.target.value)}
                className="min-h-[120px] resize-none text-lg border-primary/20 focus:border-primary"
              />
              
              <div className="flex flex-wrap gap-2">
                {['Ansioso', 'Triste', 'Grato', 'Confuso', 'Esperançoso'].map((emotion) => (
                  <Button
                    key={emotion}
                    variant="outline"
                    size="sm"
                    onClick={() => setFeeling(`Estou me sentindo ${emotion.toLowerCase()}...`)}
                    className="rounded-full"
                  >
                    {emotion}
                  </Button>
                ))}
              </div>

              <Button 
                variant="divine" 
                size="lg" 
                className="w-full"
                onClick={handleSubmit}
                disabled={!feeling.trim() || isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    Gerando oração...
                  </>
                ) : (
                  <>
                    <Sparkles className="w-5 h-5" />
                    Gerar Oração Personalizada
                  </>
                )}
              </Button>
            </div>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-6 animate-fade-up">
          {/* Prayer */}
          <Card variant="divine">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-primary mb-4">
                <PrayerHandsIcon className="w-5 h-5" />
                <span className="text-sm font-medium">Oração para você</span>
              </div>
              <p className="text-lg font-display leading-relaxed text-foreground">
                {response.prayer}
              </p>
            </CardContent>
          </Card>

          {/* Verse */}
          <Card variant="elevated">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-celestial-blue mb-4">
                <BookOpen className="w-5 h-5" />
                <span className="text-sm font-medium">Versículo</span>
              </div>
              <blockquote className="text-lg italic text-foreground mb-2">
                "{response.verse}"
              </blockquote>
              <p className="text-sm font-medium text-primary">— {response.verseReference}</p>
            </CardContent>
          </Card>

          {/* Action */}
          <Card variant="elevated">
            <CardContent className="p-6">
              <div className="flex items-center gap-2 text-accent mb-4">
                <Heart className="w-5 h-5" />
                <span className="text-sm font-medium">Ação prática</span>
              </div>
              <p className="text-foreground">{response.action}</p>
            </CardContent>
          </Card>

          <Button 
            variant="outline" 
            size="lg" 
            className="w-full"
            onClick={handleReset}
          >
            <ArrowRight className="w-5 h-5" />
            Nova Oração
          </Button>
        </div>
      )}
    </div>
  );
};

export default PrayerTool;
