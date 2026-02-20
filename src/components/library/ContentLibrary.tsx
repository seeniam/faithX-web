import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Play, Clock, BookOpen, Headphones, Star } from 'lucide-react';

const categories = ['Todos', 'Devocionais', 'Estudos', 'Orações', 'Desafios'];

const contentItems = [
  {
    id: 1,
    title: '21 Dias de Fé',
    description: 'Uma jornada transformadora para fortalecer sua fé.',
    type: 'Desafio',
    duration: '21 dias',
    image: '🙏',
    featured: true,
    progress: 0,
  },
  {
    id: 2,
    title: 'Salmos para Ansiedade',
    description: 'Encontre paz através das palavras de Davi.',
    type: 'Estudo',
    duration: '7 dias',
    image: '📖',
    featured: false,
    progress: 45,
  },
  {
    id: 3,
    title: 'Oração da Manhã',
    description: 'Comece seu dia conectado com Deus.',
    type: 'Oração Guiada',
    duration: '10 min',
    image: '☀️',
    featured: false,
    progress: 100,
  },
  {
    id: 4,
    title: 'Fundamentos da Fé',
    description: 'Aprenda os princípios básicos do cristianismo.',
    type: 'Curso',
    duration: '14 dias',
    image: '⛪',
    featured: false,
    progress: 20,
  },
  {
    id: 5,
    title: 'Meditação Bíblica',
    description: 'Técnicas de meditação baseadas nas Escrituras.',
    type: 'Devocional',
    duration: '5 min',
    image: '🕊️',
    featured: false,
    progress: 0,
  },
  {
    id: 6,
    title: 'Provérbios de Sabedoria',
    description: 'Sabedoria prática para o dia a dia.',
    type: 'Estudo',
    duration: '31 dias',
    image: '💡',
    featured: false,
    progress: 10,
  },
];

const ContentLibrary = () => {
  const [activeCategory, setActiveCategory] = React.useState('Todos');

  return (
    <div className="space-y-6">
      {/* Categories */}
      <div className="flex gap-2 overflow-x-auto pb-2">
        {categories.map((category) => (
          <Button
            key={category}
            variant={activeCategory === category ? 'default' : 'outline'}
            size="sm"
            onClick={() => setActiveCategory(category)}
            className="rounded-full whitespace-nowrap"
          >
            {category}
          </Button>
        ))}
      </div>

      {/* Featured Content */}
      {contentItems.filter(item => item.featured).map((item) => (
        <Card key={item.id} variant="divine" className="overflow-hidden">
          <CardContent className="p-0">
            <div className="flex flex-col md:flex-row">
              <div className="md:w-1/3 bg-gradient-divine p-8 flex items-center justify-center">
                <span className="text-7xl">{item.image}</span>
              </div>
              <div className="p-6 md:p-8 flex-1">
                <Badge variant="secondary" className="mb-3">
                  <Star className="w-3 h-3 mr-1" />
                  Em destaque
                </Badge>
                <h3 className="text-2xl font-display font-bold text-foreground mb-2">
                  {item.title}
                </h3>
                <p className="text-muted-foreground mb-4">{item.description}</p>
                <div className="flex items-center gap-4 text-sm text-muted-foreground mb-6">
                  <span className="flex items-center gap-1">
                    <BookOpen className="w-4 h-4" />
                    {item.type}
                  </span>
                  <span className="flex items-center gap-1">
                    <Clock className="w-4 h-4" />
                    {item.duration}
                  </span>
                </div>
                <Button variant="divine" size="lg">
                  <Play className="w-5 h-5 mr-2" />
                  Começar Jornada
                </Button>
              </div>
            </div>
          </CardContent>
        </Card>
      ))}

      {/* Content Grid */}
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
        {contentItems.filter(item => !item.featured).map((item) => (
          <Card key={item.id} variant="elevated" className="overflow-hidden hover:border-primary/30 transition-all cursor-pointer group">
            <CardContent className="p-0">
              <div className="bg-secondary p-6 flex items-center justify-center group-hover:bg-primary/10 transition-colors">
                <span className="text-5xl">{item.image}</span>
              </div>
              <div className="p-4">
                <Badge variant="outline" className="mb-2 text-xs">
                  {item.type}
                </Badge>
                <h3 className="font-semibold text-foreground mb-1">{item.title}</h3>
                <p className="text-sm text-muted-foreground mb-3 line-clamp-2">{item.description}</p>
                
                <div className="flex items-center justify-between">
                  <span className="text-xs text-muted-foreground flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {item.duration}
                  </span>
                  {item.progress > 0 && (
                    <span className="text-xs font-medium text-primary">
                      {item.progress === 100 ? 'Completo' : `${item.progress}%`}
                    </span>
                  )}
                </div>
                
                {item.progress > 0 && item.progress < 100 && (
                  <div className="mt-2 h-1 bg-secondary rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-primary rounded-full"
                      style={{ width: `${item.progress}%` }}
                    />
                  </div>
                )}
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );
};

export default ContentLibrary;
