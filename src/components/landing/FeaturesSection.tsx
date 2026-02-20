import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { 
  BibleIcon, 
  PrayerHandsIcon, 
  FlameIcon, 
  HeartCrossIcon 
} from '@/components/icons/FaithIcons';
import { Brain, Users, Zap, Sparkles } from 'lucide-react';

const features = [
  {
    icon: PrayerHandsIcon,
    title: 'Oração Instantânea',
    description: 'Digite como você está se sentindo e receba uma oração personalizada, versículo e ação prática.',
    color: 'text-primary',
  },
  {
    icon: Brain,
    title: 'IA Bíblica',
    description: 'Converse com uma IA treinada para dar conselhos baseados em princípios cristãos.',
    color: 'text-spiritual-purple',
  },
  {
    icon: FlameIcon,
    title: 'Sequência de Fé',
    description: 'Gamificação espiritual que mantém você consistente na sua jornada com Deus.',
    color: 'text-divine-amber',
  },
  {
    icon: BibleIcon,
    title: 'Biblioteca Gospel',
    description: 'Planos de leitura, devocionais, cursos e conteúdos em formato Netflix.',
    color: 'text-celestial-blue',
  },
  {
    icon: Users,
    title: 'Comunidade',
    description: 'Desafios coletivos, pedidos de oração e conexão com outros cristãos.',
    color: 'text-accent',
  },
  {
    icon: Zap,
    title: 'Funil da Fé',
    description: 'Jornada personalizada baseada nas suas necessidades espirituais.',
    color: 'text-primary',
  },
];

const FeaturesSection = () => {
  return (
    <section id="features" className="py-24 bg-background relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-6">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Recursos Poderosos</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-display font-bold text-foreground mb-4">
            Tudo que você precisa para sua
            <span className="text-gradient-divine"> jornada espiritual</span>
          </h2>
          <p className="text-lg text-muted-foreground">
            Combinamos tecnologia de ponta com sabedoria ancestral para criar 
            a melhor experiência de conexão com Deus.
          </p>
        </div>

        {/* Features grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <Card 
              key={index} 
              variant="elevated"
              className="group hover:border-primary/30 animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6">
                <div className={`w-14 h-14 rounded-2xl bg-secondary flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 ${feature.color}`}>
                  {React.createElement(feature.icon, { className: 'w-7 h-7' })}
                </div>
                <h3 className="text-xl font-display font-semibold text-foreground mb-2">
                  {feature.title}
                </h3>
                <p className="text-muted-foreground">
                  {feature.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturesSection;
