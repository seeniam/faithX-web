import { useState, useEffect } from 'react';

interface Verse {
  number: number;
  text: string;
}

interface UseBibleChapterResult {
  verses: Verse[] | null;
  isLoading: boolean;
  error: string | null;
}

// Book ID mapping for bolls.life API
// Old Testament: 1-39, New Testament: 40-66
const bookIdMap: Record<string, number> = {
  genesis: 1,
  exodus: 2,
  leviticus: 3,
  numbers: 4,
  deuteronomy: 5,
  joshua: 6,
  judges: 7,
  ruth: 8,
  '1samuel': 9,
  '2samuel': 10,
  '1kings': 11,
  '2kings': 12,
  '1chronicles': 13,
  '2chronicles': 14,
  ezra: 15,
  nehemiah: 16,
  esther: 17,
  job: 18,
  psalms: 19,
  proverbs: 20,
  ecclesiastes: 21,
  songofsolomon: 22,
  isaiah: 23,
  jeremiah: 24,
  lamentations: 25,
  ezekiel: 26,
  daniel: 27,
  hosea: 28,
  joel: 29,
  amos: 30,
  obadiah: 31,
  jonah: 32,
  micah: 33,
  nahum: 34,
  habakkuk: 35,
  zephaniah: 36,
  haggai: 37,
  zechariah: 38,
  malachi: 39,
  matthew: 40,
  mark: 41,
  luke: 42,
  john: 43,
  acts: 44,
  romans: 45,
  '1corinthians': 46,
  '2corinthians': 47,
  galatians: 48,
  ephesians: 49,
  philippians: 50,
  colossians: 51,
  '1thessalonians': 52,
  '2thessalonians': 53,
  '1timothy': 54,
  '2timothy': 55,
  titus: 56,
  philemon: 57,
  hebrews: 58,
  james: 59,
  '1peter': 60,
  '2peter': 61,
  '1john': 62,
  '2john': 63,
  '3john': 64,
  jude: 65,
  revelation: 66,
};

// Using bolls.life API - ARA (Almeida Revista e Atualizada) version
const BIBLE_API_BASE = 'https://bolls.life/get-text/ARA';

export const useBibleChapter = (abbrev: string, chapter: number): UseBibleChapterResult => {
  const [verses, setVerses] = useState<Verse[] | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchChapter = async () => {
      setIsLoading(true);
      setError(null);
      
      try {
        const bookId = bookIdMap[abbrev];
        
        if (!bookId) {
          throw new Error('Livro não encontrado');
        }
        
        // bolls.life API format: /get-text/{translation}/{bookId}/{chapter}/
        const response = await fetch(
          `${BIBLE_API_BASE}/${bookId}/${chapter}/`
        );
        
        if (!response.ok) {
          throw new Error('Erro ao carregar capítulo');
        }
        
        const data = await response.json();
        
        if (Array.isArray(data) && data.length > 0) {
          setVerses(data.map((v: { verse: number; text: string }) => ({
            number: v.verse,
            text: v.text.replace(/<[^>]*>/g, '').trim(), // Remove HTML tags
          })));
        } else {
          throw new Error('Capítulo não encontrado');
        }
      } catch (err) {
        console.error('Bible API error:', err);
        setError(err instanceof Error ? err.message : 'Erro desconhecido');
        setVerses(null);
      } finally {
        setIsLoading(false);
      }
    };

    if (abbrev && chapter) {
      fetchChapter();
    }
  }, [abbrev, chapter]);

  return { verses, isLoading, error };
};
