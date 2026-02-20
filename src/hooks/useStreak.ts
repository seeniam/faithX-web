import { useEffect, useState } from 'react';
import { supabase } from '@/integrations/supabase/client';
import { useAuth } from '@/contexts/AuthContext';

interface UserStreak {
  current_streak: number;
  longest_streak: number;
  last_activity_date: string | null;
}

export const useStreak = () => {
  const { user } = useAuth();
  const [streak, setStreak] = useState<UserStreak | null>(null);
  const [loading, setLoading] = useState(true);

  const fetchStreak = async () => {
    if (!user) {
      setStreak(null);
      setLoading(false);
      return;
    }

    try {
      const { data, error } = await supabase
        .from('user_streaks')
        .select('current_streak, longest_streak, last_activity_date')
        .eq('user_id', user.id)
        .maybeSingle();

      if (error) throw error;
      setStreak(data);
    } catch (error) {
      console.error('Error fetching streak:', error);
    } finally {
      setLoading(false);
    }
  };

  const recordActivity = async () => {
    if (!user) return;

    try {
      const { error } = await supabase.rpc('update_user_streak', {
        _user_id: user.id
      });

      if (error) throw error;
      await fetchStreak();
    } catch (error) {
      console.error('Error recording activity:', error);
    }
  };

  useEffect(() => {
    fetchStreak();
  }, [user]);

  return {
    streak,
    loading,
    currentStreak: streak?.current_streak ?? 0,
    longestStreak: streak?.longest_streak ?? 0,
    recordActivity,
    refetch: fetchStreak
  };
};
