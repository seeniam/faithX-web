import React, { useEffect, useState } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Slider } from '@/components/ui/slider';
import { Heart, Brain, Flame, Users, Pencil, Check } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';
import { toast } from 'sonner';

interface ProgressData {
  faith: number;
  knowledge: number;
  love: number;
  communion: number;
}

const progressAreas = [
  {
    key: 'faith' as keyof ProgressData,
    name: 'Fé',
    icon: Flame,
    color: 'bg-primary',
  },
  {
    key: 'knowledge' as keyof ProgressData,
    name: 'Conhecimento',
    icon: Brain,
    color: 'bg-spiritual-purple',
  },
  {
    key: 'love' as keyof ProgressData,
    name: 'Amor',
    icon: Heart,
    color: 'bg-accent',
  },
  {
    key: 'communion' as keyof ProgressData,
    name: 'Comunhão',
    icon: Users,
    color: 'bg-celestial-blue',
  },
];

const SpiritualProgress = () => {
  const { user } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [progress, setProgress] = useState<ProgressData>({
    faith: 50,
    knowledge: 50,
    love: 50,
    communion: 50,
  });

  useEffect(() => {
    if (user) {
      fetchProgress();
    }
  }, [user]);

  const fetchProgress = async () => {
    if (!user) return;
    
    try {
      const { data, error } = await supabase
        .from('spiritual_progress')
        .select('faith, knowledge, love, communion')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) throw error;

      if (data) {
        setProgress({
          faith: data.faith,
          knowledge: data.knowledge,
          love: data.love,
          communion: data.communion,
        });
      }
    } catch (error) {
      console.error('Error fetching progress:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSave = async () => {
    if (!user) return;
    
    setSaving(true);
    try {
      const { data: existing } = await supabase
        .from('spiritual_progress')
        .select('id')
        .eq('user_id', user.id)
        .maybeSingle();

      if (existing) {
        const { error } = await supabase
          .from('spiritual_progress')
          .update({
            faith: progress.faith,
            knowledge: progress.knowledge,
            love: progress.love,
            communion: progress.communion,
            updated_at: new Date().toISOString(),
          })
          .eq('user_id', user.id);

        if (error) throw error;
      } else {
        const { error } = await supabase
          .from('spiritual_progress')
          .insert({
            user_id: user.id,
            faith: progress.faith,
            knowledge: progress.knowledge,
            love: progress.love,
            communion: progress.communion,
          });

        if (error) throw error;
      }

      toast.success('Progresso salvo!');
      setIsEditing(false);
    } catch (error) {
      console.error('Error saving progress:', error);
      toast.error('Erro ao salvar progresso');
    } finally {
      setSaving(false);
    }
  };

  const handleChange = (key: keyof ProgressData, value: number[]) => {
    setProgress(prev => ({ ...prev, [key]: value[0] }));
  };

  return (
    <Card variant="elevated">
      <CardHeader className="pb-2">
        <div className="flex items-center justify-between">
          <CardTitle className="text-lg">Evolução Espiritual</CardTitle>
          {!isEditing ? (
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8"
              onClick={() => setIsEditing(true)}
            >
              <Pencil className="w-4 h-4" />
            </Button>
          ) : (
            <Button 
              variant="ghost" 
              size="icon" 
              className="h-8 w-8 text-primary"
              onClick={handleSave}
              disabled={saving}
            >
              <Check className="w-4 h-4" />
            </Button>
          )}
        </div>
      </CardHeader>
      <CardContent className="space-y-4">
        {progressAreas.map((area) => (
          <div key={area.key} className="space-y-2">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <area.icon className="w-4 h-4 text-muted-foreground" />
                <span className="text-sm font-medium text-foreground">{area.name}</span>
              </div>
              <span className="text-sm text-muted-foreground">{progress[area.key]}%</span>
            </div>
            {isEditing ? (
              <Slider
                value={[progress[area.key]]}
                onValueChange={(value) => handleChange(area.key, value)}
                max={100}
                step={5}
                className="cursor-pointer"
              />
            ) : (
              <div className="h-2 bg-secondary rounded-full overflow-hidden">
                <div 
                  className={`h-full ${area.color} rounded-full transition-all duration-500`}
                  style={{ width: `${progress[area.key]}%` }}
                />
              </div>
            )}
          </div>
        ))}
        {isEditing && (
          <p className="text-xs text-muted-foreground text-center pt-2">
            Ajuste como você se sente em cada área
          </p>
        )}
      </CardContent>
    </Card>
  );
};

export default SpiritualProgress;
