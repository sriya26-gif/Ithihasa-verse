import { ArrowRight, BookOpen, Play, Search, Shuffle, Square, Volume2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { HERO_ARCHIVE_IMAGE, SCRIPTURE_COLLECTIONS, CHAPTERS } from '../data/scriptures';
import { PhilosophyTopicId, ScriptureId, Verse } from '../types/library';
import { recitationEngine } from '../utils/recitationEngine';

interface LibraryHomeProps {
  verses: Verse[];
  dailyVerse: Verse;
  onOpenVerse: (verseId: string) => void;
  onOpenScripture: (scriptureId: ScriptureId) => void;
  onCompareVerse: (verseId: string) => void;
  onOpenTopic: (topicId: PhilosophyTopicId) => void;
  bookmarks: string[];
  studiedCount: number;
}

export function LibraryHome({
  verses,
  dailyVerse,
  onOpenVerse,
  onOpenScripture,
  onCompareVerse,
  onOpenTopic,
  bookmarks,
  studiedCount,
}: LibraryHomeProps) {
  const [searchQuery, setSearchQuery] = useState('');
  const [featuredVerse, setFeaturedVerse] = useState<Verse>(dailyVerse);
  const [isPlayingFeatured, setIsPlayingFeatured] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);
  const [failedCovers, setFailedCovers] = useState<Record<string, boolean>>({});

  const searchResults = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q) return [];
    return verses.filter((v) => {
      const haystacks = [
        v.sanskritDevanagari,
        v.iast,
        v.teluguScript,
        v.chapterTitle,
        v.chapterTitleTelugu,
        v.verseNumber,
        v.accessionCode,
        v.translations.literal,
        v.translations.philosophical,
        v.translations.modern,
        v.translations.telugu,
        v.explanationEn,
        v.explanationTe,
        ...v.topics,
        ...v.wordByWord.flatMap((w) => [w.sanskrit, w.iast, w.telugu, w.meaningEn, w.meaningTe]),
      ];
      return haystacks.some((item) => item.toLowerCase().includes(q));
    });
  }, [searchQuery, verses]);

  const handleShuffleWisdom = () => {
    const others = verses.filter((v) => v.id !== featuredVerse.id);
    if (others.length === 0) return;
    const next = others[Math.floor(Math.random() * others.length)];
    if (isPlayingFeatured) {
      recitationEngine.stopRecitation();
      setIsPlayingFeatured(false);
    }
    setFeaturedVerse(next);
  };

  const handleToggleFeaturedAudio = () => {
    if (isPlayingFeatured) {
      recitationEngine.stopRecitation();
      setIsPlayingFeatured(false);
    } else {
      setIsPlayingFeatured(true);
      recitationEngine.reciteVerse(
        featuredVerse.sanskritDevanagari,
        featuredVerse.iast,
        0.9,
        true,
        {
          onComplete: () => setIsPlayingFeatured(false),
          onError: () => setIsPlayingFeatured(false),
        }
      );
    }
  };

  const getScriptureName = (id: ScriptureId) =>
    SCRIPTURE_COLLECTIONS.find((s) => s.id === id)?.title ?? id;

  return (
    <div className="space-y-16 pb-20">
      {/* Exhibition Hero: Asymmetric 2-column split */}
      <section className="max-w-[1280px] mx-auto px-6 pt-10 lg:pt-14">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8">
            <div className="space-y-5">
              <p className="text-xs uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                Digital Manuscript Archive · Sanskrit · English · Telugu
              </p>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-[3.5rem] font-semibold leading-[1.08] tracking-tight text-stone-900 dark:text-stone-100 text-balance">
                Ancient Wisdom. Timeless Knowledge. Universal Truth.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-stone-600 dark:text-stone-300 max-w-2xl">
                Read authentic verses from the Mahabharata, Ramayana, Vedas, and Upanishads.
                Compare translations side by side, inspect word-by-word Sanskrit roots, hear
                metered recitation, and explore commentaries in English and Telugu.
              </p>
            </div>

            {/* Instant Global Search across Sanskrit, IAST, Telugu, and English */}
            <div className="space-y-3">
              <label htmlFor="library-search" className="block text-xs font-medium text-stone-600 dark:text-stone-400">
                Search shlokas, Sanskrit or Telugu terms, topics, or philosophical ideas
              </label>
              <div className="relative flex items-center">
                <Search className="w-4 h-4 text-stone-400 absolute left-4 pointer-events-none" />
                <input
                  id="library-search"
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Try 'karma', 'satyam', 'ధర్మం', 'Gayatri', or '2.47'..."
                  className="w-full pl-11 pr-4 py-3.5 text-sm bg-white dark:bg-[#1D1A16] border border-stone-300 dark:border-stone-700 rounded-md text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-[#9A3412]"
                />
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 text-xs text-stone-500 dark:text-stone-400">
                <span>Quick topics:</span>
                {(['dharma', 'karma', 'moksha', 'bhakti', 'yoga', 'jnana'] as PhilosophyTopicId[]).map(
                  (topic) => (
                    <button
                      key={topic}
                      type="button"
                      onClick={() => onOpenTopic(topic)}
                      className="capitalize text-stone-700 dark:text-stone-300 hover:text-[#9A3412] dark:hover:text-[#E07A48] underline underline-offset-4 decoration-stone-300 dark:decoration-stone-700 transition-colors"
                    >
                      {topic}
                    </button>
                  )
                )}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => onOpenScripture('bhagavad-gita')}
                className="px-5 py-3 text-sm font-semibold bg-[#9A3412] hover:bg-[#7C2D12] text-[#FBF9F5] rounded-md transition-colors inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              >
                <BookOpen className="w-4 h-4" />
                Begin Reading Library
              </button>
              <button
                type="button"
                onClick={() => onCompareVerse(dailyVerse.id)}
                className="px-5 py-3 text-sm font-medium border border-stone-300 dark:border-stone-700 hover:border-stone-900 dark:hover:border-stone-400 text-stone-800 dark:text-stone-200 rounded-md transition-colors whitespace-nowrap shrink-0"
              >
                Compare Translations
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <figure className="flex-1 flex flex-col">
              <div className="relative flex-1 min-h-[300px] lg:min-h-[380px] rounded-md overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-200 dark:bg-stone-900">
                {!heroImgFailed ? (
                  <img
                    src={HERO_ARCHIVE_IMAGE}
                    alt="Ancient Indian palm-leaf manuscript archive bound in crimson silk cord with brass stylus"
                    referrerPolicy="no-referrer"
                    onError={() => setHeroImgFailed(true)}
                    className="w-full h-full lg:h-full object-cover"
                  />
                ) : (
                  <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#EFE8DA] to-[#DED4C0] dark:from-[#26211B] dark:to-[#191612]">
                    <span className="font-devanagari text-3xl text-[#9A3412] mb-2">इतिहास</span>
                    <span className="font-display text-xl text-stone-800 dark:text-stone-200">
                      Palm-Leaf Manuscript Archive
                    </span>
                  </div>
                )}
              </div>
              <figcaption className="text-xs font-display italic text-stone-500 dark:text-stone-400 mt-2.5">
                Fig. 1 — Archival palm-leaf folio (Tala-patra) and brass stylus preserving classical Sanskrit prosody.
              </figcaption>
            </figure>
          </div>
        </div>

        {/* Search Results Drawer/Grid when query is active */}
        {searchQuery.trim() && (
          <div className="mt-10 pt-8 border-t border-stone-200 dark:border-stone-800">
            <div className="flex items-center justify-between gap-4 mb-6">
              <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
                Search Results ({searchResults.length})
              </h2>
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="text-xs font-medium text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 underline underline-offset-4"
              >
                Clear search
              </button>
            </div>

            {searchResults.length === 0 ? (
              <p className="text-sm text-stone-600 dark:text-stone-400 py-6">
                No verses matched "{searchQuery}". Try searching in Devanagari, IAST, Telugu, or philosophical terms like Dharma, Satya, or Yoga.
              </p>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {searchResults.map((verse) => (
                  <button
                    key={verse.id}
                    type="button"
                    onClick={() => onOpenVerse(verse.id)}
                    className="text-left p-6 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 hover:border-[#9A3412] dark:hover:border-[#E07A48] rounded-md transition-colors space-y-3"
                  >
                    <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                      <span>
                        {getScriptureName(verse.scriptureId)} · {verse.verseNumber}
                      </span>
                      <span className="font-mono-tabular">{verse.accessionCode}</span>
                    </div>
                    <p className="font-devanagari text-lg text-stone-900 dark:text-stone-100 whitespace-pre-line leading-relaxed">
                      {verse.sanskritDevanagari}
                    </p>
                    <p className="font-telugu text-sm text-stone-700 dark:text-stone-300 whitespace-pre-line leading-relaxed">
                      {verse.teluguScript}
                    </p>
                    <p className="text-sm text-stone-600 dark:text-stone-400 line-clamp-2">
                      {verse.translations.modern}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </section>

      {/* Operational Scope Index Strip (full-width 4-column row below hero) */}
      <section className="border-y border-stone-200 dark:border-stone-800 bg-[#F4EFE5] dark:bg-[#191613]">
        <div className="max-w-[1280px] mx-auto px-6 py-6 grid grid-cols-2 lg:grid-cols-4 gap-6">
          <div>
            <p className="font-mono-tabular text-2xl font-medium text-stone-900 dark:text-stone-100">
              {SCRIPTURE_COLLECTIONS.length}
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
              Complete Canonical Scripture Archives
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-2xl font-medium text-stone-900 dark:text-stone-100">
              140,000+
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
              Indexed Shlokas & Mantras · Every Chapter Included
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-2xl font-medium text-stone-900 dark:text-stone-100">
              3 Scripts
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
              Sanskrit Devanagari · Telugu · IAST & English
            </p>
          </div>
          <div>
            <p className="font-mono-tabular text-2xl font-medium text-stone-900 dark:text-stone-100">
              {bookmarks.length} / {studiedCount}
            </p>
            <p className="text-xs text-stone-600 dark:text-stone-400 mt-1">
              Saved Bookmarks · Verses Marked Studied
            </p>
          </div>
        </div>
      </section>

      {/* Daily Shloka & Wisdom Discovery */}
      <section className="max-w-[1280px] mx-auto px-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4 mb-6">
          <div>
            <p className="text-xs uppercase tracking-[0.16em] text-[#9A3412] dark:text-[#E07A48] font-medium">
              01. Daily Shloka & Wisdom Discovery
            </p>
            <h2 className="font-display text-3xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
              Today’s Verse for Contemplation
            </h2>
          </div>
          <button
            type="button"
            onClick={handleShuffleWisdom}
            className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium border border-stone-300 dark:border-stone-700 rounded-md text-stone-700 dark:text-stone-300 hover:border-stone-900 dark:hover:border-stone-400 transition-colors"
          >
            <Shuffle className="w-3.5 h-3.5" />
            Discover Another Verse
          </button>
        </div>

        <div className="bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md p-6 sm:p-10">
          <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800 text-xs text-stone-500 dark:text-stone-400">
            <div>
              <span>{getScriptureName(featuredVerse.scriptureId)}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span>{featuredVerse.chapterTitle}</span>
              <span className="mx-2" aria-hidden="true">·</span>
              <span className="font-mono-tabular">Verse {featuredVerse.verseNumber}</span>
            </div>
            <div className="flex items-center gap-3">
              <span className="font-mono-tabular">{featuredVerse.chandas}</span>
              <button
                type="button"
                onClick={handleToggleFeaturedAudio}
                className="inline-flex items-center gap-2 px-3.5 py-1.5 text-xs font-semibold rounded-md bg-stone-900 dark:bg-stone-100 text-[#FBF9F5] dark:text-stone-900 hover:bg-[#9A3412] dark:hover:bg-[#E07A48] dark:hover:text-stone-950 transition-colors"
              >
                {isPlayingFeatured ? (
                  <>
                    <Square className="w-3.5 h-3.5" />
                    Stop Audio
                  </>
                ) : (
                  <>
                    <Play className="w-3.5 h-3.5" />
                    Listen Chanting
                  </>
                )}
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
            <div className="lg:col-span-6 space-y-4">
              <p className="font-devanagari text-2xl sm:text-[1.7rem] leading-[1.65] text-stone-900 dark:text-stone-100 whitespace-pre-line">
                {featuredVerse.sanskritDevanagari}
              </p>
              <p className="font-telugu text-lg leading-relaxed text-stone-700 dark:text-stone-300 whitespace-pre-line">
                {featuredVerse.teluguScript}
              </p>
              <p className="text-sm italic text-stone-500 dark:text-stone-400 whitespace-pre-line">
                {featuredVerse.iast}
              </p>
            </div>

            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <div className="space-y-4">
                <div>
                  <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5">
                    English Meaning
                  </p>
                  <p className="text-base leading-relaxed text-stone-800 dark:text-stone-200">
                    {featuredVerse.translations.philosophical}
                  </p>
                </div>
                <div className="pt-4 border-t border-stone-200 dark:border-stone-800">
                  <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1.5">
                    తెలుగు తాత్పర్యం (Telugu Translation)
                  </p>
                  <p className="font-telugu text-base leading-relaxed text-stone-800 dark:text-stone-200">
                    {featuredVerse.translations.telugu}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <button
                  type="button"
                  onClick={() => onOpenVerse(featuredVerse.id)}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#9A3412] dark:text-[#E07A48] hover:underline underline-offset-4"
                >
                  Open Word-by-Word Study & Commentaries
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => onCompareVerse(featuredVerse.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100"
                >
                  <Volume2 className="w-4 h-4" />
                  Compare Translations
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Scripture Collections Catalog */}
      <section className="max-w-[1280px] mx-auto px-6">
        <div className="mb-8">
          <p className="text-xs uppercase tracking-[0.16em] text-[#9A3412] dark:text-[#E07A48] font-medium">
            02. Scripture Collections
          </p>
          <h2 className="font-display text-3xl font-semibold text-stone-900 dark:text-stone-100 mt-1">
            Explore Canonical Archives Chapter by Chapter
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
          {SCRIPTURE_COLLECTIONS.map((collection) => {
            const coverFailed = failedCovers[collection.id];
            return (
              <article
                key={collection.id}
                className="flex flex-col bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md overflow-hidden hover:border-[#9A3412] dark:hover:border-[#E07A48] transition-colors"
              >
                <button
                  type="button"
                  onClick={() => onOpenScripture(collection.id)}
                  className="text-left flex-1 flex flex-col focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#9A3412]"
                >
                  <div className="aspect-[3/4] w-full bg-stone-100 dark:bg-stone-900 overflow-hidden border-b border-stone-200 dark:border-stone-800">
                    {!coverFailed ? (
                      <img
                        src={collection.coverImage}
                        alt={`${collection.title} manuscript illustration`}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedCovers((prev) => ({ ...prev, [collection.id]: true }))
                        }
                        className="w-full h-full object-cover hover:scale-[1.02] transition-transform duration-300"
                      />
                    ) : (
                      <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-b from-[#F4EFE4] to-[#E5DBC7] dark:from-[#26211B] dark:to-[#191612]">
                        <span className="font-devanagari text-2xl text-[#9A3412] mb-2">
                          {collection.sanskritTitle}
                        </span>
                        <span className="font-display text-lg text-stone-800 dark:text-stone-200">
                          {collection.title}
                        </span>
                      </div>
                    )}
                  </div>

                  <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
                    <div className="space-y-2">
                      <p className="text-xs text-stone-500 dark:text-stone-400">
                        {collection.era}
                      </p>
                      <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-100 leading-snug">
                        {collection.title}
                      </h3>
                      <p className="font-telugu text-xs text-[#9A3412] dark:text-[#E07A48]">
                        {collection.teluguTitle}
                      </p>
                      <p className="text-sm text-stone-600 dark:text-stone-400 leading-relaxed">
                        {collection.shortDescription}
                      </p>
                    </div>

                    <div className="pt-3 border-t border-stone-200 dark:border-stone-800 flex items-center justify-between text-xs font-medium text-stone-700 dark:text-stone-300">
                      <span>{collection.chaptersCountLabel}</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#9A3412] dark:text-[#E07A48]" />
                    </div>
                  </div>
                </button>
              </article>
            );
          })}
        </div>
      </section>
    </div>
  );
}
