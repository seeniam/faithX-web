import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { Sparkles, Play, ArrowRight } from 'lucide-react';
import { CrossIcon, DoveIcon } from '@/components/icons/FaithIcons';

const HeroSection = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Animated background elements */}
      <div className="absolute inset-0 gradient-sunrise opacity-50" />
      <div className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full bg-primary/10 blur-3xl animate-float" />
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full bg-accent/10 blur-3xl animate-float delay-300" />
      
      {/* Decorative elements */}
      <div className="absolute top-32 left-10 opacity-20 animate-float">
        <DoveIcon className="w-16 h-16 text-primary" />
      </div>
      <div className="absolute bottom-40 right-16 opacity-20 animate-float delay-500">
        <CrossIcon className="w-12 h-12 text-primary" />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 border border-primary/20 mb-8 animate-fade-up">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Sua jornada espiritual começa aqui</span>
          </div>

          {/* Main heading */}
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-display font-bold text-foreground mb-6 animate-fade-up delay-100">
            Conecte-se com
            <span className="block text-gradient-divine">Deus</span>
            todos os dias
          </h1>

          {/* Subtitle */}
          <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto mb-10 animate-fade-up delay-200">
            Uma jornada espiritual personalizada com orações guiadas, versículos diários, 
            IA bíblica e uma comunidade que caminha junto com você.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-up delay-300">
            <Button variant="divine" size="xl" asChild className="group">
              <Link to="/dashboard">
                Começar Jornada Gratuita
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
            <Button variant="outline" size="xl" className="group">
              <Play className="w-5 h-5 mr-2" />
              Ver como funciona
            </Button>
          </div>

        </div>
      </div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-background to-transparent" />
    </section>
  );
};

export default HeroSection;
