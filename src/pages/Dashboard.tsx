import React, { useEffect } from 'react';
import Header from '@/components/layout/Header';
import DailyVerse from '@/components/dashboard/DailyVerse';
import StreakCard from '@/components/dashboard/StreakCard';
import QuickActions from '@/components/dashboard/QuickActions';
import SpiritualProgress from '@/components/dashboard/SpiritualProgress';
import { useStreak } from '@/hooks/useStreak';
import { useAuth } from '@/contexts/AuthContext';

const Dashboard = () => {
  const { user } = useAuth();
  const { currentStreak, longestStreak, recordActivity } = useStreak();

  // Record activity when visiting dashboard
  useEffect(() => {
    if (user) {
      recordActivity();
    }
  }, [user]);

  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Greeting */}
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              Bem-vindo! 👋
            </h1>
            <p className="text-muted-foreground">
              Deus tem uma palavra especial para você hoje.
            </p>
          </div>

          {/* Quick Actions */}
          <div className="mb-8">
            <QuickActions />
          </div>

          {/* Main Grid */}
          <div className="grid lg:grid-cols-3 gap-6">
            {/* Left Column - Main Content */}
            <div className="lg:col-span-2 space-y-6">
              <DailyVerse />
            </div>

            {/* Right Column - Stats */}
            <div className="space-y-6">
              <StreakCard streak={currentStreak} bestStreak={longestStreak} totalPrayers={0} />
              <SpiritualProgress />
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
