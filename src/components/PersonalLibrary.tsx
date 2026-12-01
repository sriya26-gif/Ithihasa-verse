import { ArrowRight, BookmarkX, Clock, Plus, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { SCRIPTURE_COLLECTIONS } from '../data/scriptures';
import { ReadingHistoryEntry, ReadingList, Verse } from '../types/library';

interface PersonalLibraryProps {
  verses: Verse[];
  bookmarks: string[];
  readingLists: ReadingList[];
  history: ReadingHistoryEntry[];
  studiedIds: string[];
  onOpenVerse: (verseId: string) => void;
  onToggleBookmark: (verseId: string) => void;
  onCreateReadingList: (name: string, description: string) => void;
  onDeleteReadingList: (listId: string) => void;
  onToggleVerseInList: (listId: string, verseId: string) => void;
  onClearHistory: () => void;
}

export function PersonalLibrary({
  verses,
  bookmarks,
  readingLists,
  history,
  studiedIds,
  onOpenVerse,
  onToggleBookmark,
  onCreateReadingList,
  onDeleteReadingList,
  onToggleVerseInList,
  onClearHistory,
}: PersonalLibraryProps) {
  const [newListName, setNewListName] = useState('');
  const [newListDesc, setNewListDesc] = useState('');

  const bookmarkedVerses = verses.filter((v) => bookmarks.includes(v.id));

  const getVerseById = (id: string) => verses.find((v) => v.id === id);
  const getCollectionTitle = (id: string) =>
    SCRIPTURE_COLLECTIONS.find((s) => s.id === id)?.title ?? id;

  const handleCreateList = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newListName.trim()) return;
    onCreateReadingList(newListName, newListDesc);
    setNewListName('');
    setNewListDesc('');
  };

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-10 space-y-12">
      <div className="flex flex-wrap items-end justify-between gap-6 border-b border-stone-200 dark:border-stone-800 pb-6">
        <div className="space-y-2">
          <p className="text-xs uppercase tracking-[0.16em] text-[#9A3412] dark:text-[#E07A48] font-medium">
            Personal Study Shelf
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold text-stone-900 dark:text-stone-100">
            Bookmarks, Reading Lists & History
          </h1>
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Saved locally in your browser so your personal study shelf remains private and ready on
            every visit.
          </p>
        </div>

        <div className="flex items-center gap-6 text-xs text-stone-600 dark:text-stone-400">
          <span>
            <strong className="font-mono-tabular text-stone-900 dark:text-stone-100">
              {bookmarks.length}
            </strong>{' '}
            Bookmarked
          </span>
          <span>
            <strong className="font-mono-tabular text-stone-900 dark:text-stone-100">
              {readingLists.length}
            </strong>{' '}
            Lists
          </span>
          <span>
            <strong className="font-mono-tabular text-stone-900 dark:text-stone-100">
              {studiedIds.length}
            </strong>{' '}
            Studied
          </span>
        </div>
      </div>

      {/* Bookmarks Section */}
      <section className="space-y-5">
        <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
          01. Bookmarked Verses ({bookmarkedVerses.length})
        </h2>

        {bookmarkedVerses.length === 0 ? (
          <div className="p-8 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md text-sm text-stone-600 dark:text-stone-400">
            No verses bookmarked yet. Open any verse in the Library and select Bookmark to keep it
            here for quick return.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {bookmarkedVerses.map((v) => (
              <div
                key={v.id}
                className="p-6 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md flex flex-col justify-between space-y-4"
              >
                <div className="space-y-2.5">
                  <div className="flex items-center justify-between gap-2 text-xs text-stone-500 dark:text-stone-400">
                    <span>
                      {getCollectionTitle(v.scriptureId)} · {v.verseNumber}
                    </span>
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(v.id)}
                      aria-label={`Remove bookmark for ${v.verseNumber}`}
                      className="inline-flex items-center gap-1 text-stone-500 hover:text-red-700"
                    >
                      <BookmarkX className="w-3.5 h-3.5" />
                      Remove
                    </button>
                  </div>
                  <p className="font-devanagari text-lg text-stone-900 dark:text-stone-100 whitespace-pre-line">
                    {v.sanskritDevanagari}
                  </p>
                  <p className="text-sm text-stone-600 dark:text-stone-400 line-clamp-2">
                    {v.translations.modern}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenVerse(v.id)}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#9A3412] dark:text-[#E07A48] hover:underline underline-offset-4"
                >
                  Open in Reader
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Personal Reading Lists */}
      <section className="space-y-6">
        <div className="flex flex-wrap items-baseline justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
            02. Personal Reading Lists
          </h2>
        </div>

        <form
          onSubmit={handleCreateList}
          className="p-5 bg-[#FAF7F0] dark:bg-[#181511] border border-stone-200 dark:border-stone-800 rounded-md grid grid-cols-1 md:grid-cols-12 gap-4 items-end"
        >
          <div className="md:col-span-4 space-y-1">
            <label htmlFor="new-list-name" className="block text-xs font-medium text-stone-700 dark:text-stone-300">
              Create New Reading List
            </label>
            <input
              id="new-list-name"
              type="text"
              value={newListName}
              onChange={(e) => setNewListName(e.target.value)}
              placeholder="e.g., Courage & Equanimity"
              className="w-full px-3 py-2 text-sm bg-white dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
            />
          </div>
          <div className="md:col-span-6 space-y-1">
            <label htmlFor="new-list-desc" className="block text-xs font-medium text-stone-700 dark:text-stone-300">
              Short Note (Optional)
            </label>
            <input
              id="new-list-desc"
              type="text"
              value={newListDesc}
              onChange={(e) => setNewListDesc(e.target.value)}
              placeholder="What theme or study goal does this list hold?"
              className="w-full px-3 py-2 text-sm bg-white dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
            />
          </div>
          <div className="md:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#9A3412] hover:bg-[#7C2D12] text-[#FBF9F5] rounded transition-colors"
            >
              <Plus className="w-3.5 h-3.5" />
              Create List
            </button>
          </div>
        </form>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {readingLists.map((list) => (
            <div
              key={list.id}
              className="p-6 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md space-y-4"
            >
              <div className="flex items-start justify-between gap-4 pb-3 border-b border-stone-200 dark:border-stone-800">
                <div>
                  <h3 className="font-display text-xl font-semibold text-stone-900 dark:text-stone-100">
                    {list.name}
                  </h3>
                  <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                    {list.description}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onDeleteReadingList(list.id)}
                  aria-label={`Delete list ${list.name}`}
                  className="p-1.5 text-stone-400 hover:text-red-700"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {list.verseIds.length === 0 ? (
                <p className="text-xs text-stone-500 dark:text-stone-400">
                  No verses in this list yet. Use "Save to List" inside any verse study page.
                </p>
              ) : (
                <ul className="divide-y divide-stone-200 dark:divide-stone-800">
                  {list.verseIds.map((vid) => {
                    const v = getVerseById(vid);
                    if (!v) return null;
                    return (
                      <li key={vid} className="py-2.5 flex items-center justify-between gap-3">
                        <button
                          type="button"
                          onClick={() => onOpenVerse(v.id)}
                          className="text-left hover:text-[#9A3412] dark:hover:text-[#E07A48] min-w-0"
                        >
                          <span className="block text-xs font-medium text-stone-900 dark:text-stone-100 truncate">
                            {getCollectionTitle(v.scriptureId)} · {v.verseNumber}
                          </span>
                          <span className="block text-xs text-stone-500 dark:text-stone-400 truncate">
                            {v.chapterTitle}
                          </span>
                        </button>
                        <button
                          type="button"
                          onClick={() => onToggleVerseInList(list.id, v.id)}
                          className="text-[11px] text-stone-400 hover:text-red-700 shrink-0"
                        >
                          Remove
                        </button>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>
          ))}
        </div>
      </section>

      {/* Reading History */}
      <section className="space-y-5">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
            03. Recent Reading History ({history.length})
          </h2>
          {history.length > 0 && (
            <button
              type="button"
              onClick={onClearHistory}
              className="text-xs text-stone-500 hover:text-stone-900 dark:hover:text-stone-100 underline underline-offset-4"
            >
              Clear History
            </button>
          )}
        </div>

        {history.length === 0 ? (
          <p className="text-sm text-stone-600 dark:text-stone-400">
            Verses you open in the reader will appear here chronologically so you can easily resume
            your study.
          </p>
        ) : (
          <div className="bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md divide-y divide-stone-200 dark:divide-stone-800">
            {history.map((entry) => {
              const v = getVerseById(entry.verseId);
              if (!v) return null;
              return (
                <div
                  key={`${entry.verseId}-${entry.visitedAt}`}
                  className="px-5 py-3.5 flex flex-wrap items-center justify-between gap-4"
                >
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onOpenVerse(v.id)}
                      className="text-sm font-medium text-stone-900 dark:text-stone-100 hover:text-[#9A3412] dark:hover:text-[#E07A48] text-left"
                    >
                      {getCollectionTitle(v.scriptureId)} · {v.verseNumber} — {v.chapterTitle}
                    </button>
                    <p className="text-xs text-stone-500 dark:text-stone-400 truncate max-w-xl mt-0.5">
                      {v.translations.modern}
                    </p>
                  </div>

                  <div className="flex items-center gap-4 text-xs text-stone-500 dark:text-stone-400 shrink-0">
                    <span className="inline-flex items-center gap-1 font-mono-tabular">
                      <Clock className="w-3 h-3" />
                      {new Date(entry.visitedAt).toLocaleDateString(undefined, {
                        month: 'short',
                        day: 'numeric',
                      })}
                    </span>
                    <button
                      type="button"
                      onClick={() => onOpenVerse(v.id)}
                      className="font-medium text-[#9A3412] dark:text-[#E07A48] hover:underline underline-offset-4"
                    >
                      Resume
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
}
