import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Link } from 'react-router-dom';
import { PrayerHandsIcon, BibleIcon } from '@/components/icons/FaithIcons';
import { MessageCircle, BookOpen } from 'lucide-react';

const actions = [
  {
    icon: PrayerHandsIcon,
    title: 'Orar agora',
    description: 'Inicie sua oração diária',
    path: '/prayer',
    color: 'bg-primary/10 text-primary',
  },
  {
    icon: BookOpen,
    title: 'Bíblia',
    description: 'Leitura imersiva',
    path: '/bible',
    color: 'bg-celestial-blue/10 text-celestial-blue',
  },
  {
    icon: MessageCircle,
    title: 'Chat Bíblico',
    description: 'Tire suas dúvidas',
    path: '/chat',
    color: 'bg-spiritual-purple/10 text-spiritual-purple',
  },
];

const QuickActions = () => {
  return (
    <div className="grid grid-cols-3 gap-4">
      {actions.map((action, index) => (
        <Link key={index} to={action.path}>
          <Card 
            variant="elevated" 
            className="h-full hover:border-primary/30 transition-all duration-300 hover:scale-[1.02] cursor-pointer group"
          >
            <CardContent className="p-4 flex flex-col items-center text-center">
              <div className={`w-12 h-12 rounded-2xl ${action.color} flex items-center justify-center mb-3 group-hover:scale-110 transition-transform`}>
                <action.icon className="w-6 h-6" />
              </div>
              <h3 className="font-semibold text-foreground mb-1">{action.title}</h3>
              <p className="text-xs text-muted-foreground">{action.description}</p>
            </CardContent>
          </Card>
        </Link>
      ))}
    </div>
  );
};

export default QuickActions;
