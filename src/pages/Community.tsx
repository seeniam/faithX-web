import React from 'react';
import Header from '@/components/layout/Header';
import CommunityFeed from '@/components/community/CommunityFeed';

const Community = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              Comunidade
            </h1>
            <p className="text-muted-foreground">
              Conecte-se, ore junto e cresça com outros cristãos.
            </p>
          </div>
          <CommunityFeed />
        </div>
      </main>
    </div>
  );
};

export default Community;
