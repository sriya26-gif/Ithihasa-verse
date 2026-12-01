import { ArrowRight, Columns2, Volume2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { SCRIPTURE_COLLECTIONS } from '../data/scriptures';
import { Verse } from '../types/library';
import { recitationEngine } from '../utils/recitationEngine';

interface CompareStudioProps {
  verses: Verse[];
  initialVerseId: string;
  onOpenVerse: (verseId: string) => void;
}

type CompareMode = 'translations' | 'commentaries' | 'cross-verse';

export function CompareStudio({ verses, initialVerseId, onOpenVerse }: CompareStudioProps) {
  const [mode, setMode] = useState<CompareMode>('translations');
  const [primaryId, setPrimaryId] = useState<string>(initialVerseId || verses[0].id);
  const [secondaryId, setSecondaryId] = useState<string>(
    verses.find((v) => v.id !== initialVerseId)?.id ?? verses[1]?.id ?? verses[0].id
  );

  const primaryVerse = useMemo(
    () => verses.find((v) => v.id === primaryId) ?? verses[0],
    [verses, primaryId]
  );

  const secondaryVerse = useMemo(
    () => verses.find((v) => v.id === secondaryId) ?? verses[1] ?? verses[0],
    [verses, secondaryId]
  );

  const getCollectionTitle = (id: string) =>
    SCRIPTURE_COLLECTIONS.find((s) => s.id === id)?.title ?? id;

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10 space-y-8">
      {/* Header & Mode Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-stone-200 dark:border-stone-800 pb-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.16em] text-[#9A3412] dark:text-[#E07A48] font-medium">
            Comparative Study Workspace
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100">
            Side-by-Side Translations & Commentaries
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400 max-w-2xl">
            Examine literal, philosophical, modern English, and Telugu renderings side by side—or
            compare two verses across different scriptures to trace shared ideas.
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 bg-[#F4EFE5] dark:bg-[#231E19] rounded-md">
          {(
            [
              { id: 'translations', label: 'Translations Matrix' },
              { id: 'commentaries', label: 'Philosophical Schools' },
              { id: 'cross-verse', label: 'Cross-Scripture Parallel' },
            ] as { id: CompareMode; label: string }[]
          ).map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setMode(tab.id)}
              className={`px-3.5 py-2 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                mode === tab.id
                  ? 'bg-white dark:bg-[#141210] text-stone-900 dark:text-stone-100 shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Verse Selector Bar */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md p-5">
        <div className="space-y-2">
          <label
            htmlFor="primary-compare-select"
            className="block text-xs font-medium text-stone-600 dark:text-stone-400"
          >
            {mode === 'cross-verse' ? 'First Verse (Left Column)' : 'Selected Verse to Compare'}
          </label>
          <select
            id="primary-compare-select"
            value={primaryVerse.id}
            onChange={(e) => setPrimaryId(e.target.value)}
            className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded-md text-stone-900 dark:text-stone-100"
          >
            {verses.map((v) => (
              <option key={v.id} value={v.id}>
                {getCollectionTitle(v.scriptureId)} — {v.verseNumber} ({v.chapterTitle})
              </option>
            ))}
          </select>
        </div>

        {mode === 'cross-verse' ? (
          <div className="space-y-2">
            <label
              htmlFor="secondary-compare-select"
              className="block text-xs font-medium text-stone-600 dark:text-stone-400"
            >
              Second Verse (Right Column)
            </label>
            <select
              id="secondary-compare-select"
              value={secondaryVerse.id}
              onChange={(e) => setSecondaryId(e.target.value)}
              className="w-full px-3.5 py-2.5 text-sm bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded-md text-stone-900 dark:text-stone-100"
            >
              {verses.map((v) => (
                <option key={v.id} value={v.id}>
                  {getCollectionTitle(v.scriptureId)} — {v.verseNumber} ({v.chapterTitle})
                </option>
              ))}
            </select>
          </div>
        ) : (
          <div className="flex items-end justify-between gap-4">
            <div className="text-xs text-stone-500 dark:text-stone-400 space-y-1">
              <p>
                Accession: <span className="font-mono-tabular">{primaryVerse.accessionCode}</span>
              </p>
              <p>Meter: {primaryVerse.chandas}</p>
            </div>
            <button
              type="button"
              onClick={() => onOpenVerse(primaryVerse.id)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A3412] dark:text-[#E07A48] hover:underline underline-offset-4 whitespace-nowrap shrink-0"
            >
              Open Full Verse Reader
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>

      {/* Mode 1: Translations Matrix */}
      {mode === 'translations' && (
        <div className="space-y-6">
          <div className="bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md p-6 sm:p-8 space-y-4">
            <div className="flex items-center justify-between gap-4">
              <span className="text-xs text-stone-500 dark:text-stone-400">
                Original Text · Sanskrit, Telugu Script & IAST
              </span>
              <button
                type="button"
                onClick={() =>
                  recitationEngine.reciteVerse(
                    primaryVerse.sanskritDevanagari,
                    primaryVerse.iast,
                    0.95,
                    false
                  )
                }
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-stone-300 dark:border-stone-700 rounded-md hover:border-[#9A3412]"
              >
                <Volume2 className="w-3.5 h-3.5" />
                Listen
              </button>
            </div>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 pt-2">
              <p className="font-devanagari text-2xl leading-relaxed text-stone-900 dark:text-stone-100 whitespace-pre-line">
                {primaryVerse.sanskritDevanagari}
              </p>
              <div className="space-y-2">
                <p className="font-telugu text-lg leading-relaxed text-stone-800 dark:text-stone-200 whitespace-pre-line">
                  {primaryVerse.teluguScript}
                </p>
                <p className="text-sm italic text-stone-500 dark:text-stone-400 whitespace-pre-line">
                  {primaryVerse.iast}
                </p>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="p-6 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md space-y-2">
              <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                01. Literal / Word-Faithful English
              </p>
              <p className="text-base leading-relaxed text-stone-800 dark:text-stone-200">
                {primaryVerse.translations.literal}
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md space-y-2">
              <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                02. Philosophical / Contemplative English
              </p>
              <p className="text-base leading-relaxed text-stone-800 dark:text-stone-200">
                {primaryVerse.translations.philosophical}
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md space-y-2">
              <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                03. Practical Modern Life English
              </p>
              <p className="text-base leading-relaxed text-stone-800 dark:text-stone-200">
                {primaryVerse.translations.modern}
              </p>
            </div>

            <div className="p-6 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md space-y-2">
              <p className="text-xs uppercase tracking-wider text-[#9A3412] dark:text-[#E07A48]">
                04. తెలుగు తాత్పర్యం (Telugu Translation)
              </p>
              <p className="font-telugu text-base leading-relaxed text-stone-800 dark:text-stone-200">
                {primaryVerse.translations.telugu}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Mode 2: Commentaries Comparison */}
      {mode === 'commentaries' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {primaryVerse.commentaries.map((comm, idx) => (
            <div
              key={comm.tradition}
              className="p-6 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="pb-3 border-b border-stone-200 dark:border-stone-800">
                  <p className="text-xs font-mono-tabular text-[#9A3412] dark:text-[#E07A48]">
                    0{idx + 1}. Interpretation
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
                    {comm.tradition}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {comm.scholar}
                  </p>
                </div>

                <p className="text-sm leading-[1.75] text-stone-800 dark:text-stone-200">
                  {comm.summaryEn}
                </p>

                <div className="pt-3 border-t border-stone-200 dark:border-stone-800">
                  <p className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                    తెలుగు సారాంశం
                  </p>
                  <p className="font-telugu text-sm leading-relaxed text-stone-700 dark:text-stone-300">
                    {comm.summaryTe}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Mode 3: Cross-Scripture Parallel Comparison */}
      {mode === 'cross-verse' && (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {[primaryVerse, secondaryVerse].map((v, idx) => (
            <article
              key={`${v.id}-${idx}`}
              className="p-6 sm:p-8 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md space-y-5"
            >
              <div className="flex items-center justify-between gap-3 pb-4 border-b border-stone-200 dark:border-stone-800">
                <div>
                  <p className="text-xs text-stone-500 dark:text-stone-400">
                    {getCollectionTitle(v.scriptureId)} · {v.verseNumber}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100 mt-0.5">
                    {v.chapterTitle}
                  </h3>
                </div>
                <Columns2 className="w-4 h-4 text-stone-400 shrink-0" />
              </div>

              <p className="font-devanagari text-xl leading-relaxed text-stone-900 dark:text-stone-100 whitespace-pre-line">
                {v.sanskritDevanagari}
              </p>

              <p className="font-telugu text-base leading-relaxed text-stone-700 dark:text-stone-300 whitespace-pre-line">
                {v.teluguScript}
              </p>

              <p className="text-xs italic text-stone-500 dark:text-stone-400 whitespace-pre-line">
                {v.iast}
              </p>

              <div className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3">
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Philosophical English
                  </p>
                  <p className="text-sm leading-relaxed text-stone-800 dark:text-stone-200 mt-1">
                    {v.translations.philosophical}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    తెలుగు తాత్పర్యం
                  </p>
                  <p className="font-telugu text-sm leading-relaxed text-stone-800 dark:text-stone-200 mt-1">
                    {v.translations.telugu}
                  </p>
                </div>
                <div>
                  <p className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Shared Themes
                  </p>
                  <p className="text-xs capitalize text-[#9A3412] dark:text-[#E07A48] mt-1">
                    {v.topics.join(' · ')}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => onOpenVerse(v.id)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A3412] dark:text-[#E07A48] hover:underline underline-offset-4"
              >
                Study Verse in Reader
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
