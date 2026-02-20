import React from 'react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import { ArrowRight, Star } from 'lucide-react';
import { CrossIcon } from '@/components/icons/FaithIcons';

const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 gradient-celestial" />
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-10 left-10">
          <Star className="w-4 h-4 text-primary-foreground animate-float" />
        </div>
        <div className="absolute top-20 right-20">
          <Star className="w-3 h-3 text-primary-foreground animate-float delay-200" />
        </div>
        <div className="absolute bottom-20 left-1/4">
          <Star className="w-5 h-5 text-primary-foreground animate-float delay-300" />
        </div>
        <div className="absolute top-1/3 right-1/4">
          <CrossIcon className="w-8 h-8 text-primary-foreground animate-float delay-500" />
        </div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-6xl font-display font-bold text-primary-foreground mb-6">
            Comece sua jornada espiritual hoje
          </h2>
          <p className="text-lg md:text-xl text-primary-foreground/80 mb-10 max-w-2xl mx-auto">
            Junte-se a milhares de pessoas que estão transformando sua vida espiritual 
            com FaithX. Gratuitamente.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Button 
              size="xl" 
              className="bg-primary-foreground text-celestial-night hover:bg-primary-foreground/90 shadow-lg group"
              asChild
            >
              <Link to="/dashboard">
                Começar Agora — É Grátis
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </Button>
          </div>

          <p className="mt-6 text-sm text-primary-foreground/60">
            Sem cartão de crédito • Cancele quando quiser
          </p>
        </div>
      </div>
    </section>
  );
};

export default CTASection;
