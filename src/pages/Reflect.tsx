import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { 
  Brain, 
  Heart, 
  Sparkles, 
  Send, 
  RefreshCw, 
  BookOpen,
  Wind,
  Moon,
  Sun,
  CloudRain,
  Loader2
} from 'lucide-react';
import { DoveIcon, PrayerHandsIcon } from '@/components/icons/FaithIcons';
import { supabase } from '@/integrations/supabase/client';
import { toast } from 'sonner';

const reflectionPrompts = [
  { icon: Heart, text: "O que está pesando no seu coração hoje?", color: "text-rose-500" },
  { icon: Brain, text: "Qual pensamento não sai da sua mente?", color: "text-purple-500" },
  { icon: Sun, text: "Pelo que você é grato neste momento?", color: "text-amber-500" },
  { icon: CloudRain, text: "O que você gostaria de entregar a Deus?", color: "text-blue-500" },
  { icon: Moon, text: "O que você precisa deixar ir?", color: "text-indigo-500" },
  { icon: Wind, text: "Qual é o seu maior desejo agora?", color: "text-teal-500" },
];

interface AIResponse {
  versiculo: string;
  reflexao: string;
  oracao: string;
}

const Reflect = () => {
  const [selectedPrompt, setSelectedPrompt] = useState<number | null>(null);
  const [reflection, setReflection] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [aiResponse, setAiResponse] = useState<AIResponse | null>(null);
  const [breathingPhase, setBreathingPhase] = useState<'inhale' | 'hold' | 'exhale' | null>(null);

  const handleSubmit = async () => {
    if (!reflection.trim()) return;
    
    setIsLoading(true);
    
    try {
      const { data, error } = await supabase.functions.invoke('reflect-ai', {
        body: { reflection: reflection.trim() }
      });

      if (error) {
        console.error('Error calling reflect-ai:', error);
        toast.error('Erro ao processar. Tente novamente.');
        setIsLoading(false);
        return;
      }

      if (data.error && !data.versiculo) {
        toast.error(data.error);
        setIsLoading(false);
        return;
      }

      setAiResponse({
        versiculo: data.versiculo,
        reflexao: data.reflexao,
        oracao: data.oracao
      });
      setIsSubmitted(true);
    } catch (err) {
      console.error('Unexpected error:', err);
      toast.error('Erro inesperado. Tente novamente.');
    } finally {
      setIsLoading(false);
    }
  };

  const handleReset = () => {
    setReflection('');
    setSelectedPrompt(null);
    setIsSubmitted(false);
    setAiResponse(null);
  };

  const startBreathing = () => {
    setBreathingPhase('inhale');
    setTimeout(() => setBreathingPhase('hold'), 4000);
    setTimeout(() => setBreathingPhase('exhale'), 7000);
    setTimeout(() => setBreathingPhase(null), 11000);
  };

  return (
    <div className="min-h-screen bg-background">
      <Header />
      
      {/* Background Elements */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-spiritual/10 rounded-full blur-3xl animate-float" />
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-celestial/10 rounded-full blur-3xl animate-float" style={{ animationDelay: '2s' }} />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 rounded-full blur-3xl" />
      </div>

      <main className="relative pt-24 pb-12 px-4">
        <div className="container mx-auto max-w-3xl">
          {/* Header */}
          <div className="text-center mb-10">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-spiritual/10 border border-spiritual/20 mb-6">
              <Brain className="w-4 h-4 text-spiritual" />
              <span className="text-sm font-medium text-spiritual">Espaço Seguro</span>
            </div>
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-4">
              Desabafe & Conecte-se
            </h1>
            <p className="text-muted-foreground max-w-lg mx-auto">
              Um momento só seu para esvaziar a mente, expressar seus sentimentos e encontrar paz interior
            </p>
          </div>

          {/* Breathing Exercise Card */}
          <Card variant="glass" className="mb-8">
            <CardContent className="p-6">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-celestial/10 flex items-center justify-center">
                    <Wind className="w-6 h-6 text-celestial" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-foreground">Respire fundo</h3>
                    <p className="text-sm text-muted-foreground">Acalme sua mente antes de começar</p>
                  </div>
                </div>
                <Button 
                  variant="celestial" 
                  size="sm"
                  onClick={startBreathing}
                  disabled={breathingPhase !== null}
                >
                  {breathingPhase ? (
                    <span className="animate-pulse">
                      {breathingPhase === 'inhale' && 'Inspire... (4s)'}
                      {breathingPhase === 'hold' && 'Segure... (3s)'}
                      {breathingPhase === 'exhale' && 'Expire... (4s)'}
                    </span>
                  ) : 'Iniciar'}
                </Button>
              </div>
              
              {breathingPhase && (
                <div className="mt-6 flex justify-center">
                  <div 
                    className={`w-24 h-24 rounded-full bg-gradient-to-br from-celestial/30 to-spiritual/30 flex items-center justify-center transition-all duration-[4000ms] ${
                      breathingPhase === 'inhale' ? 'scale-150' : 
                      breathingPhase === 'hold' ? 'scale-150' : 
                      'scale-100'
                    }`}
                  >
                    <DoveIcon className="w-10 h-10 text-celestial" />
                  </div>
                </div>
              )}
            </CardContent>
          </Card>

          {!isSubmitted ? (
            <>
              {/* Prompts */}
              <div className="mb-6">
                <h3 className="text-sm font-medium text-muted-foreground mb-4">
                  Escolha um ponto de partida ou escreva livremente
                </h3>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {reflectionPrompts.map((prompt, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedPrompt(selectedPrompt === index ? null : index)}
                      className={`p-4 rounded-2xl border text-left transition-all duration-300 ${
                        selectedPrompt === index
                          ? 'bg-primary/10 border-primary/30 shadow-lg shadow-primary/10'
                          : 'bg-card/50 border-border hover:bg-card hover:border-primary/20'
                      }`}
                    >
                      <prompt.icon className={`w-5 h-5 ${prompt.color} mb-2`} />
                      <p className="text-sm text-foreground leading-relaxed">{prompt.text}</p>
                    </button>
                  ))}
                </div>
              </div>

              {/* Writing Area */}
              <Card variant="elevated" className="mb-6">
                <CardContent className="p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <BookOpen className="w-5 h-5 text-primary" />
                    <h3 className="font-semibold text-foreground">Seu espaço de reflexão</h3>
                  </div>
                  
                  {selectedPrompt !== null && (
                    <div className="mb-4 p-3 rounded-xl bg-primary/5 border border-primary/10">
                      <p className="text-sm text-primary italic">
                        "{reflectionPrompts[selectedPrompt].text}"
                      </p>
                    </div>
                  )}
                  
                  <Textarea
                    value={reflection}
                    onChange={(e) => setReflection(e.target.value)}
                    placeholder="Escreva aqui tudo o que está em seu coração... Este é um espaço seguro, só para você e Deus."
                    className="min-h-[200px] resize-none bg-background/50 border-border/50 focus:border-primary/30 text-foreground placeholder:text-muted-foreground/60"
                  />
                  
                  <div className="flex items-center justify-between mt-4">
                    <span className="text-xs text-muted-foreground">
                      {reflection.length} caracteres
                    </span>
                    <div className="flex gap-2">
                      <Button variant="ghost" size="sm" onClick={handleReset}>
                        <RefreshCw className="w-4 h-4 mr-2" />
                        Limpar
                      </Button>
                      <Button 
                        variant="divine" 
                        size="sm"
                        onClick={handleSubmit}
                        disabled={!reflection.trim() || isLoading}
                      >
                        {isLoading ? (
                          <>
                            <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                            Buscando palavra...
                          </>
                        ) : (
                          <>
                            <Send className="w-4 h-4 mr-2" />
                            Entregar a Deus
                          </>
                        )}
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </>
          ) : (
            /* AI Response State */
            <Card variant="divine" className="py-8">
              <CardContent className="space-y-6">
                <div className="text-center">
                  <div className="w-20 h-20 mx-auto rounded-full gradient-divine flex items-center justify-center shadow-divine animate-pulse-glow mb-4">
                    <PrayerHandsIcon className="w-10 h-10 text-primary-foreground" />
                  </div>
                  <h3 className="text-2xl font-display font-bold text-foreground mb-2">
                    Uma palavra para você
                  </h3>
                  <p className="text-muted-foreground">
                    Deus ouviu seu coração e tem algo especial para dizer
                  </p>
                </div>

                {aiResponse && (
                  <div className="space-y-6">
                    {/* Versículo */}
                    <div className="bg-primary/10 rounded-2xl p-6 border border-primary/20">
                      <div className="flex items-center gap-2 mb-3">
                        <BookOpen className="w-5 h-5 text-primary" />
                        <span className="text-sm font-medium text-primary">Versículo para você</span>
                      </div>
                      <p className="text-foreground text-lg font-medium italic leading-relaxed">
                        {aiResponse.versiculo}
                      </p>
                    </div>

                    {/* Reflexão */}
                    <div className="bg-card/50 rounded-2xl p-6 border border-border">
                      <div className="flex items-center gap-2 mb-3">
                        <Heart className="w-5 h-5 text-rose-500" />
                        <span className="text-sm font-medium text-foreground">Reflexão</span>
                      </div>
                      <p className="text-muted-foreground leading-relaxed">
                        {aiResponse.reflexao}
                      </p>
                    </div>

                    {/* Oração */}
                    <div className="bg-spiritual/10 rounded-2xl p-6 border border-spiritual/20">
                      <div className="flex items-center gap-2 mb-3">
                        <Sparkles className="w-5 h-5 text-spiritual" />
                        <span className="text-sm font-medium text-spiritual">Oração</span>
                      </div>
                      <p className="text-foreground leading-relaxed italic">
                        {aiResponse.oracao}
                      </p>
                    </div>
                  </div>
                )}

                <div className="flex flex-col sm:flex-row gap-3 justify-center pt-4">
                  <Button variant="ghost" onClick={handleReset}>
                    <RefreshCw className="w-4 h-4 mr-2" />
                    Desabafar novamente
                  </Button>
                  <Button variant="divine" asChild>
                    <a href="/prayer">
                      <Sparkles className="w-4 h-4 mr-2" />
                      Ferramenta de Oração
                    </a>
                  </Button>
                </div>
              </CardContent>
            </Card>
          )}

          {/* Inspirational Quote */}
          <div className="mt-10 text-center">
            <p className="text-muted-foreground italic">
              "Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei."
            </p>
            <span className="text-sm text-primary font-medium">Mateus 11:28</span>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Reflect;
