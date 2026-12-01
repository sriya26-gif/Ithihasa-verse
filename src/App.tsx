/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { CompareStudio } from './components/CompareStudio';
import { LearningStudio } from './components/LearningStudio';
import { LibraryHome } from './components/LibraryHome';
import { PersonalLibrary } from './components/PersonalLibrary';
import { ScriptureReader } from './components/ScriptureReader';
import { TopBar } from './components/TopBar';
import { TopicsExplorer } from './components/TopicsExplorer';
import { SCRIPTURE_COLLECTIONS, VERSES } from './data/scriptures';
import { useLibraryStorage } from './hooks/useLibraryStorage';
import { NavSection, PhilosophyTopicId, ScriptureId } from './types/library';
import { recitationEngine } from './utils/recitationEngine';

export default function App() {
  const [activeSection, setActiveSection] = useState<NavSection>('library');
  const [readerOpen, setReaderOpen] = useState(false);
  const [activeVerseId, setActiveVerseId] = useState<string>(VERSES[0].id);
  const [activeScripture, setActiveScripture] = useState<ScriptureId | undefined>(undefined);
  const [compareSeedId, setCompareSeedId] = useState<string>(VERSES[0].id);
  const [activeTopicId, setActiveTopicId] = useState<PhilosophyTopicId>('dharma');
  const [isDark, setIsDark] = useState<boolean>(false);

  const {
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
  } = useLibraryStorage();

  // Deterministic Shloka of the Day based on calendar day
  const dailyVerse = useMemo(() => {
    const now = new Date();
    const daySeed =
      now.getFullYear() * 366 + now.getMonth() * 31 + now.getDate();
    return VERSES[daySeed % VERSES.length];
  }, []);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavigate = (section: NavSection) => {
    recitationEngine.stopRecitation();
    setActiveSection(section);
    setReaderOpen(false);
    scrollToTop();
  };

  const handleOpenVerse = (verseId: string) => {
    recitationEngine.stopRecitation();
    setActiveScripture(undefined);
    setActiveVerseId(verseId);
    recordVisit(verseId);
    setActiveSection('library');
    setReaderOpen(true);
    scrollToTop();
  };

  const handleOpenScripture = (scriptureId: ScriptureId) => {
    recitationEngine.stopRecitation();
    setActiveScripture(scriptureId);
    const firstVerse = VERSES.find((v) => v.scriptureId === scriptureId);
    if (firstVerse) {
      setActiveVerseId(firstVerse.id);
      recordVisit(firstVerse.id);
    }
    setActiveSection('library');
    setReaderOpen(true);
    scrollToTop();
  };

  const handleCompareVerse = (verseId: string) => {
    recitationEngine.stopRecitation();
    setCompareSeedId(verseId);
    setActiveSection('compare');
    setReaderOpen(false);
    scrollToTop();
  };

  const handleOpenTopic = (topicId: PhilosophyTopicId) => {
    recitationEngine.stopRecitation();
    setActiveTopicId(topicId);
    setActiveSection('topics');
    setReaderOpen(false);
    scrollToTop();
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FBF9F5] dark:bg-[#141210] text-stone-900 dark:text-stone-100 transition-colors duration-200">
      <TopBar
        activeSection={activeSection}
        onNavigate={handleNavigate}
        onOpenDailyShloka={() => handleOpenVerse(dailyVerse.id)}
      />

      <div className="flex-1">
        {activeSection === 'library' && !readerOpen && (
          <LibraryHome
            verses={VERSES}
            dailyVerse={dailyVerse}
            onOpenVerse={handleOpenVerse}
            onOpenScripture={handleOpenScripture}
            onCompareVerse={handleCompareVerse}
            onOpenTopic={handleOpenTopic}
            bookmarks={bookmarks}
            studiedCount={studiedIds.length}
          />
        )}

        {activeSection === 'library' && readerOpen && (
          <ScriptureReader
            verses={VERSES}
            activeVerseId={activeVerseId}
            initialScripture={activeScripture}
            onSelectVerse={(id) => {
              setActiveVerseId(id);
              recordVisit(id);
              scrollToTop();
            }}
            onBackToLibrary={() => {
              recitationEngine.stopRecitation();
              setReaderOpen(false);
              scrollToTop();
            }}
            onCompareVerse={handleCompareVerse}
            onOpenTopic={handleOpenTopic}
            bookmarks={bookmarks}
            studiedIds={studiedIds}
            readingLists={readingLists}
            onToggleBookmark={toggleBookmark}
            onToggleStudied={toggleStudied}
            onToggleVerseInList={toggleVerseInList}
            onCreateReadingList={createReadingList}
            isDark={isDark}
            onToggleDark={() => setIsDark((p) => !p)}
          />
        )}

        {activeSection === 'compare' && (
          <CompareStudio
            verses={VERSES}
            initialVerseId={compareSeedId}
            onOpenVerse={handleOpenVerse}
          />
        )}

        {activeSection === 'topics' && (
          <TopicsExplorer
            verses={VERSES}
            activeTopicId={activeTopicId}
            onSelectTopic={setActiveTopicId}
            onOpenVerse={handleOpenVerse}
            onCompareVerse={handleCompareVerse}
          />
        )}

        {activeSection === 'learn' && (
          <LearningStudio
            bestQuizScore={bestQuizScore}
            onUpdateBestScore={updateBestQuizScore}
            onOpenVerse={handleOpenVerse}
          />
        )}

        {activeSection === 'saved' && (
          <PersonalLibrary
            verses={VERSES}
            bookmarks={bookmarks}
            readingLists={readingLists}
            history={history}
            studiedIds={studiedIds}
            onOpenVerse={handleOpenVerse}
            onToggleBookmark={toggleBookmark}
            onCreateReadingList={createReadingList}
            onDeleteReadingList={deleteReadingList}
            onToggleVerseInList={toggleVerseInList}
            onClearHistory={clearHistory}
          />
        )}
      </div>

      <footer className="border-t border-stone-200 dark:border-stone-800 bg-[#F4EFE5] dark:bg-[#191613]">
        <div className="max-w-[1280px] mx-auto px-6 py-10 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          <div className="md:col-span-5 space-y-2">
            <p className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
              Ithihasa Verse
            </p>
            <p className="text-sm text-stone-600 dark:text-stone-400">
              Ancient Wisdom. Timeless Knowledge. Universal Truth.
            </p>
            <p className="text-xs text-stone-500 dark:text-stone-400 pt-1">
              Preserving Indian scriptural heritage across Sanskrit, English, and Telugu.
            </p>
          </div>

          <div className="md:col-span-4 space-y-2">
            <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Scripture Collections
            </p>
            <ul className="space-y-1.5 text-xs">
              {SCRIPTURE_COLLECTIONS.map((col) => (
                <li key={col.id}>
                  <button
                    type="button"
                    onClick={() => handleOpenScripture(col.id)}
                    className="text-stone-700 dark:text-stone-300 hover:text-[#9A3412] dark:hover:text-[#E07A48] transition-colors"
                  >
                    {col.title}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3 space-y-2">
            <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Study Tools
            </p>
            <ul className="space-y-1.5 text-xs">
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate('compare')}
                  className="text-stone-700 dark:text-stone-300 hover:text-[#9A3412] dark:hover:text-[#E07A48]"
                >
                  Side-by-Side Comparison
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate('topics')}
                  className="text-stone-700 dark:text-stone-300 hover:text-[#9A3412] dark:hover:text-[#E07A48]"
                >
                  Dharma & Philosophy Explorer
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate('learn')}
                  className="text-stone-700 dark:text-stone-300 hover:text-[#9A3412] dark:hover:text-[#E07A48]"
                >
                  Interactive Quiz & Root Primer
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => handleNavigate('saved')}
                  className="text-stone-700 dark:text-stone-300 hover:text-[#9A3412] dark:hover:text-[#E07A48]"
                >
                  Bookmarks & Reading Lists
                </button>
              </li>
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}
