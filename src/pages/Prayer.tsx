import React from 'react';
import Header from '@/components/layout/Header';
import PrayerTool from '@/components/prayer/PrayerTool';

const Prayer = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="max-w-2xl mx-auto">
            <PrayerTool />
          </div>
        </div>
      </main>
    </div>
  );
};

export default Prayer;
