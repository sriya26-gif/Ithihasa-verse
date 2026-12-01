import { ArrowRight, Play } from 'lucide-react';
import { useMemo } from 'react';
import { PHILOSOPHY_TOPICS } from '../data/philosophyAndLearning';
import { SCRIPTURE_COLLECTIONS } from '../data/scriptures';
import { PhilosophyTopicId, Verse } from '../types/library';
import { recitationEngine } from '../utils/recitationEngine';

interface TopicsExplorerProps {
  verses: Verse[];
  activeTopicId: PhilosophyTopicId;
  onSelectTopic: (topicId: PhilosophyTopicId) => void;
  onOpenVerse: (verseId: string) => void;
  onCompareVerse: (verseId: string) => void;
}

export function TopicsExplorer({
  verses,
  activeTopicId,
  onSelectTopic,
  onOpenVerse,
  onCompareVerse,
}: TopicsExplorerProps) {
  const activeTopic = useMemo(
    () => PHILOSOPHY_TOPICS.find((t) => t.id === activeTopicId) ?? PHILOSOPHY_TOPICS[0],
    [activeTopicId]
  );

  const matchingVerses = useMemo(
    () => verses.filter((v) => v.topics.includes(activeTopic.id)),
    [verses, activeTopic.id]
  );

  const getCollectionTitle = (id: string) =>
    SCRIPTURE_COLLECTIONS.find((s) => s.id === id)?.title ?? id;

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10 space-y-10">
      <div className="space-y-2 border-b border-stone-200 dark:border-stone-800 pb-6">
        <p className="text-xs uppercase tracking-[0.16em] text-[#9A3412] dark:text-[#E07A48] font-medium">
          Thematic Philosophy Explorer
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100">
          Explore Timeless Concepts Across Scriptures
        </h1>
        <p className="text-sm text-stone-600 dark:text-stone-400 max-w-2xl">
          Trace how core principles—Dharma, Karma, Moksha, Bhakti, Yoga, and Jnana—evolve from the
          Vedas and Upanishads into the lived dialogues of the Ramayana and Mahabharata.
        </p>
      </div>

      {/* Topic Selector Tabs */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
        {PHILOSOPHY_TOPICS.map((topic) => {
          const isSelected = topic.id === activeTopic.id;
          return (
            <button
              key={topic.id}
              type="button"
              onClick={() => onSelectTopic(topic.id)}
              className={`p-4 rounded-md border text-left transition-colors ${
                isSelected
                  ? 'bg-[#9A3412] text-[#FBF9F5] border-[#9A3412]'
                  : 'bg-white dark:bg-[#1B1814] border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 hover:border-[#9A3412]'
              }`}
            >
              <span className="block font-display text-xl font-semibold">{topic.name}</span>
              <span
                className={`block font-devanagari text-xs mt-1 ${
                  isSelected ? 'text-[#FDE8D8]' : 'text-stone-500 dark:text-stone-400'
                }`}
              >
                {topic.sanskrit}
              </span>
              <span
                className={`block font-telugu text-xs mt-0.5 ${
                  isSelected ? 'text-[#FDE8D8]' : 'text-stone-500 dark:text-stone-400'
                }`}
              >
                {topic.telugu}
              </span>
            </button>
          );
        })}
      </div>

      {/* Topic Overview Essay */}
      <section className="bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md p-6 sm:p-10 space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4 pb-5 border-b border-stone-200 dark:border-stone-800">
          <div>
            <h2 className="font-display text-3xl font-semibold text-stone-900 dark:text-stone-100">
              {activeTopic.name}{' '}
              <span className="font-devanagari font-normal text-2xl text-stone-500 dark:text-stone-400 ml-2">
                {activeTopic.sanskrit}
              </span>
              <span className="font-telugu font-normal text-xl text-[#9A3412] dark:text-[#E07A48] ml-3">
                {activeTopic.telugu}
              </span>
            </h2>
            <p className="text-xs italic text-stone-500 dark:text-stone-400 mt-1.5">
              {activeTopic.etymology}
            </p>
          </div>
          <span className="font-mono-tabular text-xs text-stone-500 dark:text-stone-400">
            {matchingVerses.length} Linked Verses
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-4">
            <p className="text-base leading-[1.75] text-stone-800 dark:text-stone-200">
              {activeTopic.summaryEn}
            </p>
            <p className="font-telugu text-base leading-[1.85] text-stone-700 dark:text-stone-300 pt-2">
              {activeTopic.summaryTe}
            </p>
            <div className="pt-3 border-t border-stone-200 dark:border-stone-800">
              <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                Scriptural Arc
              </p>
              <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                {activeTopic.scripturalArc}
              </p>
            </div>
          </div>

          <div className="lg:col-span-5 bg-[#FAF7F0] dark:bg-[#15120F] border border-stone-200 dark:border-stone-800 rounded-md p-6 space-y-3">
            <p className="text-xs uppercase tracking-wider text-[#9A3412] dark:text-[#E07A48] font-medium">
              Core Philosophical Pillars
            </p>
            <ul className="space-y-3 text-sm text-stone-800 dark:text-stone-200">
              {activeTopic.corePrinciples.map((principle, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span className="font-mono-tabular text-xs text-stone-400 mt-0.5">
                    0{idx + 1}.
                  </span>
                  <span className="leading-relaxed">{principle}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Linked Verses Across Scriptures */}
      <section className="space-y-5">
        <h3 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
          Verses Illuminating {activeTopic.name} ({matchingVerses.length})
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {matchingVerses.map((verse) => (
            <article
              key={verse.id}
              className="p-6 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md flex flex-col justify-between space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                  <span>
                    {getCollectionTitle(verse.scriptureId)} · {verse.verseNumber}
                  </span>
                  <button
                    type="button"
                    onClick={() =>
                      recitationEngine.reciteVerse(
                        verse.sanskritDevanagari,
                        verse.iast,
                        0.95,
                        false
                      )
                    }
                    className="inline-flex items-center gap-1 text-stone-700 dark:text-stone-300 hover:text-[#9A3412]"
                  >
                    <Play className="w-3 h-3" />
                    Recite
                  </button>
                </div>

                <p className="font-devanagari text-xl leading-relaxed text-stone-900 dark:text-stone-100 whitespace-pre-line">
                  {verse.sanskritDevanagari}
                </p>
                <p className="font-telugu text-sm leading-relaxed text-stone-700 dark:text-stone-300 whitespace-pre-line">
                  {verse.teluguScript}
                </p>
                <p className="text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
                  {verse.translations.modern}
                </p>
                <p className="font-telugu text-xs text-stone-600 dark:text-stone-400 leading-relaxed">
                  {verse.translations.telugu}
                </p>
              </div>

              <div className="pt-4 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between gap-4 text-xs">
                <button
                  type="button"
                  onClick={() => onOpenVerse(verse.id)}
                  className="inline-flex items-center gap-1.5 font-semibold text-[#9A3412] dark:text-[#E07A48] hover:underline underline-offset-4"
                >
                  Open Verse Study
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => onCompareVerse(verse.id)}
                  className="text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
                >
                  Compare
                </button>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}
