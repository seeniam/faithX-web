import React, { useState } from 'react';
import Header from '@/components/layout/Header';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Volume2, BookOpen, ChevronLeft, ChevronRight, Maximize2, Minimize2, Loader2 } from 'lucide-react';
import { bibleBooks } from '@/data/bibleBooks';
import { useBibleChapter } from '@/hooks/useBibleChapter';

const Bible = () => {
  const [selectedBook, setSelectedBook] = useState(bibleBooks[0]);
  const [selectedChapter, setSelectedChapter] = useState(1);
  const [isImmersive, setIsImmersive] = useState(false);

  const { verses, isLoading, error } = useBibleChapter(selectedBook.abbrev, selectedChapter);

  const handlePrevChapter = () => {
    if (selectedChapter > 1) {
      setSelectedChapter(selectedChapter - 1);
    }
  };

  const handleNextChapter = () => {
    if (selectedChapter < selectedBook.chapters) {
      setSelectedChapter(selectedChapter + 1);
    }
  };

  const handleBookChange = (bookName: string) => {
    const book = bibleBooks.find(b => b.name === bookName);
    if (book) {
      setSelectedBook(book);
      setSelectedChapter(1);
    }
  };

  return (
    <div className={`min-h-screen bg-background transition-all duration-500 ${isImmersive ? 'bg-gradient-to-b from-background via-primary/5 to-background' : ''}`}>
      {!isImmersive && <Header />}
      
      <main className={`${isImmersive ? 'pt-4' : 'pt-24'} pb-12 transition-all duration-500`}>
        <div className={`mx-auto px-4 transition-all duration-500 ${isImmersive ? 'max-w-3xl' : 'container'}`}>
          {/* Header Controls */}
          <div className={`flex items-center justify-between mb-6 ${isImmersive ? 'opacity-50 hover:opacity-100 transition-opacity' : ''}`}>
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <BookOpen className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h1 className={`font-display font-bold text-foreground transition-all ${isImmersive ? 'text-xl' : 'text-2xl md:text-3xl'}`}>
                  Bíblia Sagrada
                </h1>
                {!isImmersive && (
                  <p className="text-sm text-muted-foreground">Leitura imersiva da Palavra</p>
                )}
              </div>
            </div>
            
            <div className="flex items-center gap-2">
              <Button variant="ghost" size="icon" className="text-muted-foreground hover:text-primary">
                <Volume2 className="w-5 h-5" />
              </Button>
              <Button 
                variant="ghost" 
                size="icon" 
                className="text-muted-foreground hover:text-primary"
                onClick={() => setIsImmersive(!isImmersive)}
              >
                {isImmersive ? <Minimize2 className="w-5 h-5" /> : <Maximize2 className="w-5 h-5" />}
              </Button>
            </div>
          </div>

          {/* Book and Chapter Selection */}
          <Card variant="elevated" className={`mb-6 ${isImmersive ? 'opacity-60 hover:opacity-100 transition-opacity' : ''}`}>
            <CardContent className="p-4">
              <div className="flex flex-wrap items-center gap-4">
                <Select value={selectedBook.name} onValueChange={handleBookChange}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Livro" />
                  </SelectTrigger>
                  <SelectContent>
                    {bibleBooks.map((book) => (
                      <SelectItem key={book.abbrev} value={book.name}>
                        {book.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <Select value={selectedChapter.toString()} onValueChange={(value) => setSelectedChapter(parseInt(value))}>
                  <SelectTrigger className="w-[120px]">
                    <SelectValue placeholder="Capítulo" />
                  </SelectTrigger>
                  <SelectContent>
                    {Array.from({ length: selectedBook.chapters }, (_, i) => i + 1).map((chapter) => (
                      <SelectItem key={chapter} value={chapter.toString()}>
                        Capítulo {chapter}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>

                <div className="flex items-center gap-2 ml-auto">
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handlePrevChapter}
                    disabled={selectedChapter <= 1}
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="outline"
                    size="icon"
                    onClick={handleNextChapter}
                    disabled={selectedChapter >= selectedBook.chapters}
                  >
                    <ChevronRight className="w-4 h-4" />
                  </Button>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Bible Content */}
          <Card variant={isImmersive ? 'default' : 'divine'} className={`${isImmersive ? 'border-none shadow-none bg-transparent' : ''}`}>
            <CardContent className={`${isImmersive ? 'p-0' : 'p-6 md:p-8'}`}>
              <div className="mb-4">
                <h2 className={`font-display font-semibold text-primary ${isImmersive ? 'text-2xl text-center mb-8' : 'text-xl'}`}>
                  {selectedBook.name} {selectedChapter}
                </h2>
              </div>
              
              <ScrollArea className={`${isImmersive ? 'h-[70vh]' : 'h-[50vh]'}`}>
                {isLoading ? (
                  <div className="h-full flex flex-col items-center justify-center py-12">
                    <Loader2 className="w-8 h-8 text-primary animate-spin mb-4" />
                    <p className="text-muted-foreground">Carregando...</p>
                  </div>
                ) : error ? (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 rounded-2xl bg-destructive/10 flex items-center justify-center mb-4">
                      <BookOpen className="w-8 h-8 text-destructive" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Erro ao carregar</h3>
                    <p className="text-muted-foreground mb-6 max-w-sm">{error}</p>
                    <Button onClick={() => window.location.reload()}>Tentar novamente</Button>
                  </div>
                ) : verses && verses.length > 0 ? (
                  <div className={`space-y-4 ${isImmersive ? 'text-center' : ''}`}>
                    {verses.map((verse) => (
                      <p 
                        key={verse.number} 
                        className={`leading-relaxed transition-all duration-300 hover:text-primary ${
                          isImmersive 
                            ? 'text-xl md:text-2xl text-foreground/90 font-light' 
                            : 'text-base md:text-lg text-foreground/80'
                        }`}
                      >
                        <sup className="text-primary/60 font-medium mr-1">{verse.number}</sup>
                        {verse.text}
                      </p>
                    ))}
                  </div>
                ) : (
                  <div className="h-full flex flex-col items-center justify-center text-center py-12">
                    <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4">
                      <BookOpen className="w-8 h-8 text-primary" />
                    </div>
                    <h3 className="text-xl font-semibold text-foreground mb-2">Nenhum versículo encontrado</h3>
                    <p className="text-muted-foreground">Selecione outro capítulo para continuar lendo.</p>
                  </div>
                )}
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Reading Progress */}
          {!isImmersive && (
            <div className="mt-6 text-center text-sm text-muted-foreground">
              Lendo capítulo {selectedChapter} de {selectedBook.chapters}
            </div>
          )}
        </div>
      </main>
    </div>
  );
};

export default Bible;
