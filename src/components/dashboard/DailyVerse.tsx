import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Share2, Bookmark, Volume2 } from 'lucide-react';

const dailyVerses = [
  {
    text: "Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.",
    reference: "João 3:16",
  },
  {
    text: "O Senhor é o meu pastor; nada me faltará.",
    reference: "Salmos 23:1",
  },
  {
    text: "Confie no Senhor de todo o seu coração e não se apoie em seu próprio entendimento.",
    reference: "Provérbios 3:5",
  },
];

const DailyVerse = () => {
  const verse = dailyVerses[Math.floor(Math.random() * dailyVerses.length)];

  return (
    <Card variant="divine" className="relative overflow-hidden">
      <div className="absolute top-0 right-0 w-40 h-40 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-32 h-32 bg-accent/5 rounded-full translate-y-1/2 -translate-x-1/2" />
      
      <CardContent className="p-6 relative z-10">
        <div className="flex items-center justify-between mb-4">
          <span className="text-sm font-medium text-primary">Versículo do Dia</span>
          <div className="flex gap-2">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
              <Volume2 className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
              <Bookmark className="w-4 h-4" />
            </Button>
            <Button variant="ghost" size="icon" className="h-8 w-8 text-muted-foreground hover:text-primary">
              <Share2 className="w-4 h-4" />
            </Button>
          </div>
        </div>
        
        <blockquote className="text-xl md:text-2xl font-display font-medium text-foreground mb-4 leading-relaxed">
          "{verse.text}"
        </blockquote>
        
        <p className="text-sm font-medium text-primary">— {verse.reference}</p>
      </CardContent>
    </Card>
  );
};

export default DailyVerse;
