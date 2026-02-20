import React from 'react';
import Header from '@/components/layout/Header';
import ContentLibrary from '@/components/library/ContentLibrary';

const Library = () => {
  return (
    <div className="min-h-screen bg-background">
      <Header />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          <div className="mb-8">
            <h1 className="text-3xl md:text-4xl font-display font-bold text-foreground mb-2">
              Biblioteca Gospel
            </h1>
            <p className="text-muted-foreground">
              Devocionais, estudos, orações guiadas e muito mais.
            </p>
          </div>
          <ContentLibrary />
        </div>
      </main>
    </div>
  );
};

export default Library;
