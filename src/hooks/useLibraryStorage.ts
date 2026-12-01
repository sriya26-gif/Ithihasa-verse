import { useEffect, useState } from 'react';
import { ReadingHistoryEntry, ReadingList } from '../types/library';

const BOOKMARKS_KEY = 'ithihasa_bookmarks_v1';
const LISTS_KEY = 'ithihasa_reading_lists_v1';
const HISTORY_KEY = 'ithihasa_reading_history_v1';
const STUDIED_KEY = 'ithihasa_studied_verses_v1';
const QUIZ_BEST_KEY = 'ithihasa_quiz_best_v1';

const DEFAULT_LISTS: ReadingList[] = [
  {
    id: 'list-morning',
    name: 'Morning Contemplation',
    description: 'Prayers and hymns to begin the day with clarity and gratitude.',
    verseIds: ['ved-rv-3-62-10', 'up-brihad-1-3-28', 'up-isha-1'],
    createdAt: '2026-01-01T00:00:00.000Z',
  },
  {
    id: 'list-dharma',
    name: 'Dharma & Daily Ethics',
    description: 'Practical verses on truthfulness, perseverance, and selfless action.',
    verseIds: ['bg-2-47', 'ram-2-109-10', 'up-taittiriya-1-11'],
    createdAt: '2026-01-01T00:00:00.000Z',
  },
];

export function useLibraryStorage() {
  const [bookmarks, setBookmarks] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(BOOKMARKS_KEY);
      return saved ? (JSON.parse(saved) as string[]) : ['bg-2-47', 'up-isha-1'];
    } catch {
      return ['bg-2-47', 'up-isha-1'];
    }
  });

  const [readingLists, setReadingLists] = useState<ReadingList[]>(() => {
    try {
      const saved = localStorage.getItem(LISTS_KEY);
      return saved ? (JSON.parse(saved) as ReadingList[]) : DEFAULT_LISTS;
    } catch {
      return DEFAULT_LISTS;
    }
  });

  const [history, setHistory] = useState<ReadingHistoryEntry[]>(() => {
    try {
      const saved = localStorage.getItem(HISTORY_KEY);
      return saved ? (JSON.parse(saved) as ReadingHistoryEntry[]) : [];
    } catch {
      return [];
    }
  });

  const [studiedIds, setStudiedIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(STUDIED_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [bestQuizScore, setBestQuizScore] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(QUIZ_BEST_KEY);
      return saved ? Number(saved) : 0;
    } catch {
      return 0;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(BOOKMARKS_KEY, JSON.stringify(bookmarks));
    } catch {
      // ignore storage errors
    }
  }, [bookmarks]);

  useEffect(() => {
    try {
      localStorage.setItem(LISTS_KEY, JSON.stringify(readingLists));
    } catch {
      // ignore storage errors
    }
  }, [readingLists]);

  useEffect(() => {
    try {
      localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
    } catch {
      // ignore storage errors
    }
  }, [history]);

  useEffect(() => {
    try {
      localStorage.setItem(STUDIED_KEY, JSON.stringify(studiedIds));
    } catch {
      // ignore storage errors
    }
  }, [studiedIds]);

  useEffect(() => {
    try {
      localStorage.setItem(QUIZ_BEST_KEY, String(bestQuizScore));
    } catch {
      // ignore storage errors
    }
  }, [bestQuizScore]);

  const toggleBookmark = (verseId: string) => {
    setBookmarks((prev) =>
      prev.includes(verseId) ? prev.filter((id) => id !== verseId) : [verseId, ...prev]
    );
  };

  const toggleStudied = (verseId: string) => {
    setStudiedIds((prev) =>
      prev.includes(verseId) ? prev.filter((id) => id !== verseId) : [verseId, ...prev]
    );
  };

  const recordVisit = (verseId: string) => {
    setHistory((prev) => {
      const filtered = prev.filter((entry) => entry.verseId !== verseId);
      return [{ verseId, visitedAt: new Date().toISOString() }, ...filtered].slice(0, 25);
    });
  };

  const clearHistory = () => {
    setHistory([]);
  };

  const createReadingList = (name: string, description: string, initialVerseId?: string) => {
    const trimmed = name.trim();
    if (!trimmed) return;
    const newList: ReadingList = {
      id: `list-${Date.now()}`,
      name: trimmed,
      description: description.trim() || 'Personal scripture reading collection.',
      verseIds: initialVerseId ? [initialVerseId] : [],
      createdAt: new Date().toISOString(),
    };
    setReadingLists((prev) => [newList, ...prev]);
  };

  const deleteReadingList = (listId: string) => {
    setReadingLists((prev) => prev.filter((list) => list.id !== listId));
  };

  const toggleVerseInList = (listId: string, verseId: string) => {
    setReadingLists((prev) =>
      prev.map((list) => {
        if (list.id !== listId) return list;
        const exists = list.verseIds.includes(verseId);
        return {
          ...list,
          verseIds: exists
            ? list.verseIds.filter((id) => id !== verseId)
            : [...list.verseIds, verseId],
        };
      })
    );
  };

  const updateBestQuizScore = (score: number) => {
    setBestQuizScore((prev) => Math.max(prev, score));
  };

  return {
    bookmarks,
    readingLists,
    history,
    studiedIds,
    bestQuizScore,
    toggleBookmark,
    toggleStudied,
    recordVisit,
    clearHistory,
    createReadingList,
    deleteReadingList,
    toggleVerseInList,
    updateBestQuizScore,
  };
}
