import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Flame, Trophy, TrendingUp } from 'lucide-react';

interface StreakCardProps {
  streak: number;
  bestStreak: number;
  totalPrayers: number;
}

const StreakCard = ({ streak = 12, bestStreak = 30, totalPrayers = 156 }: StreakCardProps) => {
  const weekDays = ['D', 'S', 'T', 'Q', 'Q', 'S', 'S'];
  const todayIndex = new Date().getDay();
  
  // Mock completed days (would come from real data)
  const completedDays = [true, true, true, true, true, false, false];

  return (
    <Card variant="elevated" className="overflow-hidden">
      <CardContent className="p-6">
        {/* Streak header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-14 h-14 rounded-2xl gradient-divine flex items-center justify-center shadow-divine">
              <Flame className="w-7 h-7 text-primary-foreground" />
            </div>
            <div>
              <p className="text-sm text-muted-foreground">Sequência atual</p>
              <p className="text-3xl font-display font-bold text-foreground">{streak} dias</p>
            </div>
          </div>
        </div>

        {/* Week progress */}
        <div className="flex gap-2 mb-6">
          {weekDays.map((day, index) => (
            <div key={index} className="flex-1 flex flex-col items-center gap-2">
              <div 
                className={`w-full aspect-square rounded-xl flex items-center justify-center text-sm font-medium transition-all ${
                  index === todayIndex
                    ? 'gradient-divine text-primary-foreground shadow-divine'
                    : completedDays[index]
                    ? 'bg-primary/20 text-primary'
                    : 'bg-secondary text-muted-foreground'
                }`}
              >
                {completedDays[index] && index !== todayIndex ? '✓' : day}
              </div>
            </div>
          ))}
        </div>

        {/* Stats */}
        <div className="grid grid-cols-2 gap-4">
          <div className="p-4 rounded-xl bg-secondary">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Trophy className="w-4 h-4" />
              <span className="text-xs">Recorde</span>
            </div>
            <p className="text-xl font-semibold text-foreground">{bestStreak} dias</p>
          </div>
          <div className="p-4 rounded-xl bg-secondary">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <TrendingUp className="w-4 h-4" />
              <span className="text-xs">Total de orações</span>
            </div>
            <p className="text-xl font-semibold text-foreground">{totalPrayers}</p>
          </div>
        </div>
      </CardContent>
    </Card>
  );
};

export default StreakCard;
