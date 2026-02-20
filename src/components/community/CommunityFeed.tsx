import React from 'react';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { PrayerHandsIcon } from '@/components/icons/FaithIcons';
import { Heart, MessageCircle, Share2, Users, Trophy, Flame } from 'lucide-react';

const challenges = [
  {
    id: 1,
    title: 'Desafio 7 Dias de Gratidão',
    participants: 1234,
    daysLeft: 5,
    icon: '🙏',
  },
  {
    id: 2,
    title: 'Jejum de Redes Sociais',
    participants: 856,
    daysLeft: 12,
    icon: '📱',
  },
];

const prayerRequests = [
  {
    id: 1,
    user: 'Maria S.',
    initials: 'MS',
    request: 'Por favor, orem pela saúde da minha mãe que está no hospital.',
    prayers: 45,
    timeAgo: '2h',
  },
  {
    id: 2,
    user: 'João P.',
    initials: 'JP',
    request: 'Peço orações pelo meu novo emprego que começo amanhã.',
    prayers: 32,
    timeAgo: '4h',
  },
  {
    id: 3,
    user: 'Ana C.',
    initials: 'AC',
    request: 'Gratidão! Deus respondeu minhas orações. Consegui a aprovação!',
    prayers: 78,
    timeAgo: '6h',
    isTestimony: true,
  },
];

const CommunityFeed = () => {
  return (
    <div className="space-y-6">
      {/* Active Challenges */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-display font-semibold text-foreground">
            Desafios Ativos
          </h2>
          <Button variant="ghost" size="sm">Ver todos</Button>
        </div>
        
        <div className="grid md:grid-cols-2 gap-4">
          {challenges.map((challenge) => (
            <Card key={challenge.id} variant="elevated" className="overflow-hidden hover:border-primary/30 transition-all">
              <CardContent className="p-4">
                <div className="flex items-start gap-4">
                  <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-2xl">
                    {challenge.icon}
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground mb-1">{challenge.title}</h3>
                    <div className="flex items-center gap-4 text-sm text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <Users className="w-4 h-4" />
                        {challenge.participants.toLocaleString()}
                      </span>
                      <span className="flex items-center gap-1">
                        <Flame className="w-4 h-4 text-primary" />
                        {challenge.daysLeft} dias restantes
                      </span>
                    </div>
                  </div>
                  <Button variant="glow" size="sm">Participar</Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>

      {/* Prayer Requests */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-display font-semibold text-foreground">
            Pedidos de Oração
          </h2>
          <Button variant="divine" size="sm">
            <PrayerHandsIcon className="w-4 h-4 mr-2" />
            Novo Pedido
          </Button>
        </div>

        <div className="space-y-4">
          {prayerRequests.map((request) => (
            <Card key={request.id} variant={request.isTestimony ? 'divine' : 'elevated'}>
              <CardContent className="p-4">
                <div className="flex gap-4">
                  <Avatar className="w-10 h-10">
                    <AvatarFallback className="bg-primary/10 text-primary text-sm font-medium">
                      {request.initials}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <span className="font-medium text-foreground">{request.user}</span>
                      <span className="text-sm text-muted-foreground">· {request.timeAgo}</span>
                      {request.isTestimony && (
                        <Badge variant="secondary" className="bg-primary/10 text-primary">
                          <Trophy className="w-3 h-3 mr-1" />
                          Testemunho
                        </Badge>
                      )}
                    </div>
                    <p className="text-foreground mb-3">{request.request}</p>
                    <div className="flex items-center gap-4">
                      <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                        <PrayerHandsIcon className="w-4 h-4 mr-1" />
                        Orar ({request.prayers})
                      </Button>
                      <Button variant="ghost" size="sm" className="text-muted-foreground">
                        <MessageCircle className="w-4 h-4 mr-1" />
                        Comentar
                      </Button>
                      <Button variant="ghost" size="sm" className="text-muted-foreground">
                        <Share2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default CommunityFeed;
