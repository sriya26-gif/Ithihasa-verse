import {
  ArrowLeft,
  ArrowRight,
  Bookmark,
  CheckCircle2,
  Columns2,
  ListPlus,
  Loader2,
  Moon,
  Play,
  Plus,
  Search,
  Square,
  Sun,
  Volume2,
} from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import {
  GITA_CHAPTERS_META,
  MAHABHARATA_PARVAS_META,
  RAMAYANA_KANDAS_META,
  UPANISHADS_META,
  VEDAS_META,
} from '../data/canonicalIndex';
import { SCRIPTURE_COLLECTIONS } from '../data/scriptures';
import {
  ExplanationLanguage,
  PhilosophyTopicId,
  ReadingList,
  ScriptureId,
  Verse,
} from '../types/library';
import {
  devanagariToIast,
  devanagariToTelugu,
  extractSanskritWords,
  stripVedicAccents,
} from '../utils/indicTransliterator';
import { recitationEngine } from '../utils/recitationEngine';

interface ScriptureReaderProps {
  verses: Verse[];
  activeVerseId: string;
  initialScripture?: ScriptureId;
  onSelectVerse: (verseId: string) => void;
  onBackToLibrary: () => void;
  onCompareVerse: (verseId: string) => void;
  onOpenTopic: (topicId: PhilosophyTopicId) => void;
  bookmarks: string[];
  studiedIds: string[];
  readingLists: ReadingList[];
  onToggleBookmark: (verseId: string) => void;
  onToggleStudied: (verseId: string) => void;
  onToggleVerseInList: (listId: string, verseId: string) => void;
  onCreateReadingList: (name: string, description: string, initialVerseId?: string) => void;
  isDark: boolean;
  onToggleDark: () => void;
}

interface ArchiveVerseItem {
  key: string;
  refLabel: string;
  sanskrit: string;
  iast?: string;
  english?: string;
  wordMeanings?: string;
  commentaries?: Array<{ scholar: string; text: string }>;
}

interface ArchiveSubSection {
  id: string;
  label: string;
  count?: number;
}

export function ScriptureReader({
  verses,
  activeVerseId,
  initialScripture,
  onSelectVerse,
  onBackToLibrary,
  onCompareVerse,
  onOpenTopic,
  bookmarks,
  studiedIds,
  readingLists,
  onToggleBookmark,
  onToggleStudied,
  onToggleVerseInList,
  onCreateReadingList,
  isDark,
  onToggleDark,
}: ScriptureReaderProps) {
  const curatedMatch = useMemo(
    () => verses.find((v) => v.id === activeVerseId) ?? verses[0],
    [verses, activeVerseId]
  );

  const [selectedScripture, setSelectedScripture] = useState<ScriptureId>(
    initialScripture ?? curatedMatch.scriptureId
  );

  // Sync scripture when activeVerseId changes from outside (e.g., Daily Shloka / Search)
  useEffect(() => {
    const found = verses.find((v) => v.id === activeVerseId);
    if (found) {
      setSelectedScripture(found.scriptureId);
      if (found.scriptureId === 'bhagavad-gita') {
        const ch = Number(found.verseNumber.split('.')[0]) || 2;
        const sl = Number(found.verseNumber.split('.')[1]) || 47;
        setGitaChapter(ch);
        setTargetVerseRef(String(sl));
      } else if (found.scriptureId === 'ramayana') {
        const parts = found.verseNumber.split('.');
        setRamayanaKanda(Number(parts[0]) || 1);
        setRamayanaSarg(Number(parts[1]) || 1);
        setTargetVerseRef(parts[2] || '1');
      } else if (found.scriptureId === 'mahabharata') {
        setMahabharataParva(3);
        setMahabharataChapter(313);
      } else if (found.scriptureId === 'upanishads') {
        if (found.chapterId.includes('isha')) setUpanishadId('isavasya');
        else if (found.chapterId.includes('katha')) setUpanishadId('katha');
        else if (found.chapterId.includes('brihad')) setUpanishadId('brihadaranyaka');
        else if (found.chapterId.includes('taittiriya')) setUpanishadId('taittiriya');
        setUpanishadPart(1);
      } else if (found.scriptureId === 'vedas') {
        if (found.chapterId === 'ved-av12') {
          setVedaId('atharvaveda');
          setVedaSection('12');
          setVedaSub('1');
        } else {
          setVedaId('rigveda');
          const parts = found.verseNumber.split('.');
          setVedaSection(parts[0] || '1');
          setVedaSub(parts[1] || '1');
        }
      }
    }
  }, [activeVerseId, verses]);

  useEffect(() => {
    if (initialScripture) {
      setSelectedScripture(initialScripture);
    }
  }, [initialScripture]);

  // Canonical location state across all 5 scriptures
  const [gitaChapter, setGitaChapter] = useState<number>(2);
  const [mahabharataParva, setMahabharataParva] = useState<number>(1);
  const [mahabharataChapter, setMahabharataChapter] = useState<number>(1);
  const [ramayanaKanda, setRamayanaKanda] = useState<number>(1);
  const [ramayanaSarg, setRamayanaSarg] = useState<number>(1);
  const [upanishadId, setUpanishadId] = useState<string>('isavasya');
  const [upanishadPart, setUpanishadPart] = useState<number>(1);
  const [vedaId, setVedaId] = useState<'rigveda' | 'yajurveda' | 'samaveda' | 'atharvaveda'>('rigveda');
  const [vedaSection, setVedaSection] = useState<string>('1');
  const [vedaSub, setVedaSub] = useState<string>('1');

  // Loaded archive state
  const [archiveVerses, setArchiveVerses] = useState<ArchiveVerseItem[]>([]);
  const [archiveSubSections, setArchiveSubSections] = useState<ArchiveSubSection[]>([]);
  const [archiveHeader, setArchiveHeader] = useState<string>('');
  const [activeArchiveIdx, setActiveArchiveIdx] = useState<number>(0);
  const [targetVerseRef, setTargetVerseRef] = useState<string>('');
  const [chapterSearch, setChapterSearch] = useState<string>('');
  const [jumpInput, setJumpInput] = useState<string>('');
  const [loadingArchive, setLoadingArchive] = useState<boolean>(false);
  const [archiveError, setArchiveError] = useState<string | null>(null);

  // Detailed multi-scholar enrichment for Bhagavad Gita individual shlokas
  const [gitaDetail, setGitaDetail] = useState<{
    transliteration?: string;
    commentaries: Array<{ scholar: string; text: string }>;
  } | null>(null);
  const [loadingDetail, setLoadingDetail] = useState<boolean>(false);

  // Display & interactive study states
  const [showDevanagari, setShowDevanagari] = useState(true);
  const [showTeluguScript, setShowTeluguScript] = useState(true);
  const [showIast, setShowIast] = useState(true);
  const [explanationLang, setExplanationLang] = useState<ExplanationLanguage>('both');
  const [selectedWordIdx, setSelectedWordIdx] = useState(0);
  const [showAllWordsTable, setShowAllWordsTable] = useState(false);
  const [activeCommentaryIdx, setActiveCommentaryIdx] = useState(0);
  const [listDropdownOpen, setListDropdownOpen] = useState(false);
  const [newListName, setNewListName] = useState('');

  // Audio states
  const [isPlaying, setIsPlaying] = useState(false);
  const [activeLineIdx, setActiveLineIdx] = useState(-1);
  const [playbackRate, setPlaybackRate] = useState<number>(1.0);
  const [withDrone, setWithDrone] = useState(true);

  useEffect(() => {
    return () => {
      recitationEngine.stopRecitation();
    };
  }, []);

  // Load complete canonical verses from Express archive backend whenever location changes
  useEffect(() => {
    let cancelled = false;
    async function loadArchive() {
      setLoadingArchive(true);
      setArchiveError(null);
      setChapterSearch('');

      try {
        if (selectedScripture === 'bhagavad-gita') {
          const res = await fetch(`/api/archive/gita/${gitaChapter}`);
          if (!res.ok) throw new Error('Failed to load Bhagavad Gita chapter');
          const data = (await res.json()) as {
            chapter: number;
            verses: Array<{
              chapter: number;
              verse: number;
              text: string;
              commentaries?: Record<string, string>;
            }>;
          };
          if (cancelled) return;
          const mapped: ArchiveVerseItem[] = data.verses.map((v) => ({
            key: `gita-${v.chapter}-${v.verse}`,
            refLabel: `${v.chapter}.${v.verse}`,
            sanskrit: v.text,
            commentaries: Object.entries(v.commentaries || {}).map(([scholar, text]) => ({
              scholar,
              text,
            })),
          }));
          setArchiveVerses(mapped);
          setArchiveSubSections(
            GITA_CHAPTERS_META.map((c) => ({
              id: String(c.chapter),
              label: `Ch. ${c.chapter} · ${c.title}`,
              count: c.versesCount,
            }))
          );
          const meta = GITA_CHAPTERS_META.find((c) => c.chapter === gitaChapter);
          setArchiveHeader(meta ? `${meta.sanskritName} — ${meta.summary}` : '');
          const desiredIdx = targetVerseRef
            ? mapped.findIndex((m) => m.refLabel === `${gitaChapter}.${targetVerseRef}`)
            : 0;
          setActiveArchiveIdx(desiredIdx >= 0 ? desiredIdx : 0);
        } else if (selectedScripture === 'mahabharata') {
          const res = await fetch(
            `/api/archive/mahabharata/${mahabharataParva}?chapter=${mahabharataChapter}`
          );
          if (!res.ok) throw new Error('Failed to load Mahabharata Parva');
          const data = (await res.json()) as {
            parva: number;
            totalShlokasInParva: number;
            chapters: Array<{ chapter: number; count: number }>;
            activeChapter: number;
            verses: Array<{ chapter: number; shloka: number; text: string }>;
          };
          if (cancelled) return;
          if (data.activeChapter !== mahabharataChapter) {
            setMahabharataChapter(data.activeChapter);
          }
          const mapped: ArchiveVerseItem[] = data.verses.map((v, idx) => ({
            key: `mbh-${mahabharataParva}-${v.chapter}-${v.shloka}-${idx}`,
            refLabel: `${mahabharataParva}.${v.chapter}.${v.shloka}`,
            sanskrit: v.text,
          }));
          setArchiveVerses(mapped);
          setArchiveSubSections(
            data.chapters.map((c) => ({
              id: String(c.chapter),
              label: `Adhyaya ${c.chapter}`,
              count: c.count,
            }))
          );
          const meta = MAHABHARATA_PARVAS_META.find((p) => p.book === mahabharataParva);
          setArchiveHeader(
            `${meta?.sanskritTitle || ''} · ${data.totalShlokasInParva.toLocaleString()} shlokas in Parva`
          );
          setActiveArchiveIdx(0);
        } else if (selectedScripture === 'ramayana') {
          const res = await fetch(`/api/archive/ramayana/${ramayanaKanda}?sarg=${ramayanaSarg}`);
          if (!res.ok) throw new Error('Failed to load Valmiki Ramayana Kanda');
          const data = (await res.json()) as {
            kanda: number;
            totalShlokasInKanda: number;
            sargas: Array<{ sarg: number; count: number }>;
            activeSarg: number;
            verses: Array<{
              sarg: number;
              shloka: number;
              text: string;
              translation?: string;
              word_meanings?: string;
            }>;
          };
          if (cancelled) return;
          if (data.activeSarg !== ramayanaSarg) {
            setRamayanaSarg(data.activeSarg);
          }
          const mapped: ArchiveVerseItem[] = data.verses.map((v, idx) => ({
            key: `ram-${ramayanaKanda}-${v.sarg}-${v.shloka}-${idx}`,
            refLabel: `${ramayanaKanda}.${v.sarg}.${v.shloka}`,
            sanskrit: v.text,
            english: v.translation,
            wordMeanings: v.word_meanings,
          }));
          setArchiveVerses(mapped);
          setArchiveSubSections(
            data.sargas.map((s) => ({
              id: String(s.sarg),
              label: `Sarga ${s.sarg}`,
              count: s.count,
            }))
          );
          const meta = RAMAYANA_KANDAS_META.find((k) => k.kanda === ramayanaKanda);
          setArchiveHeader(
            `${meta?.sanskritTitle || ''} · ${data.totalShlokasInKanda.toLocaleString()} shlokas in Kanda`
          );
          const desiredIdx = targetVerseRef
            ? mapped.findIndex((m) => m.refLabel.endsWith(`.${targetVerseRef}`))
            : 0;
          setActiveArchiveIdx(desiredIdx >= 0 ? desiredIdx : 0);
        } else if (selectedScripture === 'upanishads') {
          const res = await fetch(`/api/archive/upanishads/${upanishadId}?part=${upanishadPart}`);
          if (!res.ok) throw new Error('Failed to load Upanishad');
          const data = (await res.json()) as {
            id: string;
            activePart: number;
            parts: Array<{ part: number; label: string }>;
            passages: Array<{
              ref: string;
              kind: string;
              sanskrit: string;
              iast?: string;
              english?: string;
              commentary?: { commentator?: string; sanskrit?: string; english?: string };
            }>;
          };
          if (cancelled) return;
          const mapped: ArchiveVerseItem[] = data.passages.map((p, idx) => ({
            key: `up-${upanishadId}-${data.activePart}-${p.ref}-${idx}`,
            refLabel: `${p.kind} ${p.ref}`,
            sanskrit: p.sanskrit,
            iast: p.iast,
            english: p.english,
            commentaries: p.commentary
              ? [
                  {
                    scholar: p.commentary.commentator || 'Classical Bhashya',
                    text: [p.commentary.english, p.commentary.sanskrit]
                      .filter(Boolean)
                      .join('\n\n'),
                  },
                ]
              : [],
          }));
          setArchiveVerses(mapped);
          setArchiveSubSections(
            data.parts.map((pt) => ({
              id: String(pt.part),
              label: pt.label,
            }))
          );
          const meta = UPANISHADS_META.find((u) => u.id === upanishadId);
          setArchiveHeader(meta ? `${meta.sanskritTitle} · ${meta.veda}` : '');
          setActiveArchiveIdx(0);
        } else if (selectedScripture === 'vedas') {
          const res = await fetch(
            `/api/archive/vedas/${vedaId}/${encodeURIComponent(vedaSection)}?sub=${encodeURIComponent(
              vedaSub
            )}`
          );
          if (!res.ok) throw new Error('Failed to load Veda section');
          const data = (await res.json()) as {
            subSections: Array<{ id: string; label: string }>;
            activeSubSection: string;
            header: string;
            verses: Array<{ ref: string; sanskrit: string; english?: string }>;
          };
          if (cancelled) return;
          if (data.activeSubSection && data.activeSubSection !== vedaSub) {
            setVedaSub(data.activeSubSection);
          }
          const mapped: ArchiveVerseItem[] = data.verses.map((v, idx) => ({
            key: `ved-${vedaId}-${vedaSection}-${v.ref}-${idx}`,
            refLabel: v.ref,
            sanskrit: v.sanskrit,
            english: v.english,
          }));
          setArchiveVerses(mapped);
          setArchiveSubSections(data.subSections);
          setArchiveHeader(data.header || '');
          setActiveArchiveIdx(0);
        }
      } catch (err) {
        if (!cancelled) {
          setArchiveError(err instanceof Error ? err.message : 'Unable to reach scripture archive');
        }
      } finally {
        if (!cancelled) {
          setLoadingArchive(false);
          setTargetVerseRef('');
        }
      }
    }

    void loadArchive();
    return () => {
      cancelled = true;
    };
  }, [
    selectedScripture,
    gitaChapter,
    mahabharataParva,
    mahabharataChapter,
    ramayanaKanda,
    ramayanaSarg,
    upanishadId,
    upanishadPart,
    vedaId,
    vedaSection,
    vedaSub,
  ]);

  const currentArchiveItem = archiveVerses[activeArchiveIdx] ?? null;

  // Fetch multi-scholar commentaries (Adi Shankara, Ramanuja, Madhva, Sivananda, etc.) for active Bhagavad Gita shloka
  useEffect(() => {
    if (selectedScripture !== 'bhagavad-gita' || !currentArchiveItem) {
      setGitaDetail(null);
      return;
    }
    const parts = currentArchiveItem.refLabel.split('.');
    const ch = Number(parts[0]);
    const sl = Number(parts[1]);
    if (!ch || !sl) return;

    let cancelled = false;
    setLoadingDetail(true);
    fetch(`/api/archive/gita/${ch}/${sl}`)
      .then((r) => (r.ok ? r.json() : null))
      .then((detail: Record<string, unknown> | null) => {
        if (cancelled || !detail) return;
        const commentaries: Array<{ scholar: string; text: string }> = [];
        const scholarKeys = [
          'siva',
          'purohit',
          'chinmay',
          'adi',
          'gambir',
          'sankar',
          'raman',
          'madhav',
          'prabhu',
          'tej',
        ];
        for (const k of scholarKeys) {
          const entry = detail[k] as
            | { author?: string; et?: string; ec?: string; ht?: string; hc?: string; sc?: string }
            | undefined;
          if (!entry) continue;
          const partsText = [entry.et, entry.ec, entry.ht, entry.hc, entry.sc].filter(Boolean);
          if (partsText.length > 0) {
            commentaries.push({
              scholar: entry.author || k,
              text: partsText.join('\n\n'),
            });
          }
        }
        setGitaDetail({
          transliteration:
            typeof detail.transliteration === 'string' ? detail.transliteration : undefined,
          commentaries,
        });
      })
      .catch(() => {
        // silent fallback to base chapter data
      })
      .finally(() => {
        if (!cancelled) setLoadingDetail(false);
      });

    return () => {
      cancelled = true;
    };
  }, [selectedScripture, currentArchiveItem?.key]);

  // Reset per-verse state when active shloka changes
  useEffect(() => {
    setSelectedWordIdx(0);
    setActiveCommentaryIdx(0);
    setListDropdownOpen(false);
    recitationEngine.stopRecitation();
    setIsPlaying(false);
    setActiveLineIdx(-1);
  }, [currentArchiveItem?.key]);

  // Check if the current archive verse corresponds to one of our deep curated Telugu+English study verses
  const matchingCuratedVerse: Verse | null = useMemo(() => {
    if (!currentArchiveItem) return null;
    if (selectedScripture === 'bhagavad-gita') {
      return (
        verses.find(
          (v) => v.scriptureId === 'bhagavad-gita' && v.verseNumber === currentArchiveItem.refLabel
        ) ?? null
      );
    }
    if (selectedScripture === 'ramayana') {
      return (
        verses.find(
          (v) => v.scriptureId === 'ramayana' && v.verseNumber === currentArchiveItem.refLabel
        ) ?? null
      );
    }
    if (selectedScripture === 'mahabharata') {
      return (
        verses.find(
          (v) => v.scriptureId === 'mahabharata' && v.verseNumber === currentArchiveItem.refLabel
        ) ?? null
      );
    }
    if (selectedScripture === 'upanishads') {
      if (upanishadId === 'isavasya' && currentArchiveItem.refLabel.endsWith('1')) {
        return verses.find((v) => v.id === 'up-isha-1') ?? null;
      }
      if (upanishadId === 'katha' && currentArchiveItem.refLabel.includes('1.3.14')) {
        return verses.find((v) => v.id === 'up-katha-3-14') ?? null;
      }
      if (upanishadId === 'brihadaranyaka' && currentArchiveItem.refLabel.includes('1.3.28')) {
        return verses.find((v) => v.id === 'up-brihad-1-3-28') ?? null;
      }
      if (upanishadId === 'taittiriya' && currentArchiveItem.refLabel.includes('1.11')) {
        return verses.find((v) => v.id === 'up-taittiriya-1-11') ?? null;
      }
    }
    if (selectedScripture === 'vedas') {
      if (vedaId === 'rigveda' && vedaSection === '1' && vedaSub === '1' && activeArchiveIdx === 0) {
        return verses.find((v) => v.id === 'ved-rv-1-1-1') ?? null;
      }
      if (
        vedaId === 'rigveda' &&
        vedaSection === '3' &&
        vedaSub === '62' &&
        currentArchiveItem.refLabel.endsWith('.10')
      ) {
        return verses.find((v) => v.id === 'ved-rv-3-62-10') ?? null;
      }
      if (
        vedaId === 'rigveda' &&
        vedaSection === '10' &&
        vedaSub === '191' &&
        currentArchiveItem.refLabel.endsWith('.2')
      ) {
        return verses.find((v) => v.id === 'ved-rv-10-191-2') ?? null;
      }
      if (
        vedaId === 'atharvaveda' &&
        vedaSection === '12' &&
        vedaSub === '1' &&
        activeArchiveIdx === 0
      ) {
        return verses.find((v) => v.id === 'ved-av-12-1-1') ?? null;
      }
    }
    return null;
  }, [
    currentArchiveItem,
    selectedScripture,
    verses,
    upanishadId,
    vedaId,
    vedaSection,
    vedaSub,
    activeArchiveIdx,
  ]);

  const displaySanskrit = useMemo(() => {
    if (matchingCuratedVerse) return matchingCuratedVerse.sanskritDevanagari;
    return currentArchiveItem?.sanskrit || '';
  }, [matchingCuratedVerse, currentArchiveItem]);

  const displayTeluguScript = useMemo(() => {
    if (matchingCuratedVerse) return matchingCuratedVerse.teluguScript;
    return displaySanskrit ? devanagariToTelugu(displaySanskrit) : '';
  }, [matchingCuratedVerse, displaySanskrit]);

  const displayIast = useMemo(() => {
    if (matchingCuratedVerse) return matchingCuratedVerse.iast;
    if (gitaDetail?.transliteration) return gitaDetail.transliteration;
    if (currentArchiveItem?.iast) return currentArchiveItem.iast;
    return displaySanskrit ? devanagariToIast(displaySanskrit) : '';
  }, [matchingCuratedVerse, gitaDetail, currentArchiveItem, displaySanskrit]);

  // Dynamic word list (curated morphological analysis OR automatic Sanskrit-Telugu-IAST word breakdown)
  const displayWords = useMemo(() => {
    if (matchingCuratedVerse) return matchingCuratedVerse.wordByWord;
    const rawWords = extractSanskritWords(displaySanskrit);
    return rawWords.map((w) => ({
      sanskrit: w,
      iast: devanagariToIast(w),
      telugu: devanagariToTelugu(w),
      grammar: 'Sanskrit Word Token',
      root: 'Click speaker to hear',
      meaningEn: currentArchiveItem?.wordMeanings ? 'See word gloss below' : 'Sanskrit pada',
      meaningTe: devanagariToTelugu(w),
    }));
  }, [matchingCuratedVerse, displaySanskrit, currentArchiveItem]);

  const mergedCommentaries = useMemo(() => {
    if (matchingCuratedVerse) {
      const base = matchingCuratedVerse.commentaries.map((c) => ({
        tradition: c.tradition,
        scholar: c.scholar,
        textEn: c.summaryEn,
        textTe: c.summaryTe,
      }));
      const extra = (gitaDetail?.commentaries || []).map((c) => ({
        tradition: c.scholar,
        scholar: 'Classical / Archival Commentary',
        textEn: c.text,
        textTe: '',
      }));
      return [...base, ...extra];
    }

    const fromGitaDetail = (gitaDetail?.commentaries || []).map((c) => ({
      tradition: c.scholar,
      scholar: 'Bhagavad Gita Archive',
      textEn: c.text,
      textTe: '',
    }));

    if (fromGitaDetail.length > 0) return fromGitaDetail;

    return (currentArchiveItem?.commentaries || []).map((c) => ({
      tradition: c.scholar,
      scholar: 'Archival Commentary',
      textEn: c.text,
      textTe: '',
    }));
  }, [matchingCuratedVerse, gitaDetail, currentArchiveItem]);

  const filteredArchiveList = useMemo(() => {
    const q = chapterSearch.trim().toLowerCase();
    return archiveVerses
      .map((item, index) => ({ item, index }))
      .filter(({ item }) => {
        if (!q) return true;
        return (
          item.refLabel.toLowerCase().includes(q) ||
          item.sanskrit.toLowerCase().includes(q) ||
          (item.english && item.english.toLowerCase().includes(q)) ||
          devanagariToIast(item.sanskrit).toLowerCase().includes(q) ||
          devanagariToTelugu(item.sanskrit).toLowerCase().includes(q)
        );
      });
  }, [archiveVerses, chapterSearch]);

  const activeCollection = SCRIPTURE_COLLECTIONS.find((s) => s.id === selectedScripture);
  const trackingId = matchingCuratedVerse?.id || currentArchiveItem?.key || activeVerseId;
  const isBookmarked = bookmarks.includes(trackingId);
  const isStudied = studiedIds.includes(trackingId);

  const handleScriptureSwitch = (scriptureId: ScriptureId) => {
    recitationEngine.stopRecitation();
    setIsPlaying(false);
    setActiveLineIdx(-1);
    setSelectedScripture(scriptureId);
    setTargetVerseRef('');
  };

  const handlePlayToggle = () => {
    if (isPlaying) {
      recitationEngine.stopRecitation();
      setIsPlaying(false);
      setActiveLineIdx(-1);
    } else {
      const speakSource = stripVedicAccents(displaySanskrit || currentArchiveItem?.english || '');
      if (!speakSource) return;
      setIsPlaying(true);
      recitationEngine.reciteVerse(speakSource, displayIast || speakSource, playbackRate, withDrone, {
        onLineChange: (idx) => setActiveLineIdx(idx),
        onComplete: () => {
          setIsPlaying(false);
          setActiveLineIdx(-1);
        },
        onError: () => {
          setIsPlaying(false);
          setActiveLineIdx(-1);
        },
      });
    }
  };

  const handleJumpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const num = jumpInput.trim();
    if (!num) return;
    const exact = archiveVerses.findIndex(
      (v) =>
        v.refLabel === num ||
        v.refLabel.endsWith(`.${num}`) ||
        v.refLabel.split(' ').pop() === num
    );
    if (exact >= 0) {
      setActiveArchiveIdx(exact);
      setJumpInput('');
    }
  };

  const devanagariLines = displaySanskrit ? displaySanskrit.split('\n').filter(Boolean) : [];
  const teluguLines = displayTeluguScript ? displayTeluguScript.split('\n').filter(Boolean) : [];
  const iastLines = displayIast ? displayIast.split('\n').filter(Boolean) : [];
  const selectedWord = displayWords[selectedWordIdx] ?? displayWords[0];

  return (
    <div className="max-w-[1280px] mx-auto px-6 py-8 space-y-8">
      {/* Top Breadcrumb & Scripture Tabs */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-stone-500 dark:text-stone-400">
            <button
              type="button"
              onClick={onBackToLibrary}
              className="inline-flex items-center gap-1.5 text-stone-700 dark:text-stone-300 hover:text-[#9A3412] dark:hover:text-[#E07A48] font-medium"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Library Index
            </button>
            <span aria-hidden="true">/</span>
            <span>{activeCollection?.title}</span>
            {currentArchiveItem && (
              <>
                <span aria-hidden="true">/</span>
                <span className="font-mono-tabular text-stone-700 dark:text-stone-300">
                  {currentArchiveItem.refLabel}
                </span>
              </>
            )}
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onToggleDark}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium border border-stone-300 dark:border-stone-700 rounded-md text-stone-700 dark:text-stone-300 hover:border-stone-900 dark:hover:border-stone-400 transition-colors"
            >
              {isDark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
              {isDark ? 'Daylight Parchment' : 'Evening Reading Lamp'}
            </button>
          </div>
        </div>

        {/* Scripture Tradition Switcher (CSS selector 2 target!) */}
        <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 dark:border-stone-800 pb-4">
          {SCRIPTURE_COLLECTIONS.map((col) => {
            const active = col.id === selectedScripture;
            return (
              <button
                key={col.id}
                type="button"
                onClick={() => handleScriptureSwitch(col.id)}
                className={`px-3.5 py-2 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                  active
                    ? 'bg-stone-900 dark:bg-stone-100 text-[#FBF9F5] dark:text-stone-900'
                    : 'bg-[#F4EFE5] dark:bg-[#1F1B17] text-stone-700 dark:text-stone-300 hover:bg-stone-200 dark:hover:bg-stone-800'
                }`}
              >
                {col.title}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Two-Zone Reader Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Navigation Rail: Complete Canonical Books, Chapters & Every Shloka */}
        <aside className="lg:col-span-3 space-y-5 bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md p-5">
          {/* Primary Book / Parva / Kanda / Upanishad / Veda Selector */}
          <div className="space-y-3">
            <p className="text-xs uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
              Complete Canonical Index
            </p>

            {selectedScripture === 'bhagavad-gita' && (
              <div className="space-y-2">
                <label htmlFor="gita-ch-select" className="block text-xs font-medium text-stone-700 dark:text-stone-300">
                  Chapter (1–18 · 700 Shlokas)
                </label>
                <select
                  id="gita-ch-select"
                  value={gitaChapter}
                  onChange={(e) => setGitaChapter(Number(e.target.value))}
                  className="w-full px-3 py-2 text-xs bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
                >
                  {GITA_CHAPTERS_META.map((ch) => (
                    <option key={ch.chapter} value={ch.chapter}>
                      Ch. {ch.chapter}: {ch.title} ({ch.versesCount})
                    </option>
                  ))}
                </select>
              </div>
            )}

            {selectedScripture === 'mahabharata' && (
              <div className="space-y-3">
                <div>
                  <label htmlFor="mbh-parva-select" className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Parva (1–18)
                  </label>
                  <select
                    id="mbh-parva-select"
                    value={mahabharataParva}
                    onChange={(e) => {
                      setMahabharataParva(Number(e.target.value));
                      setMahabharataChapter(1);
                    }}
                    className="w-full px-3 py-2 text-xs bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
                  >
                    {MAHABHARATA_PARVAS_META.map((p) => (
                      <option key={p.book} value={p.book}>
                        {p.title}
                      </option>
                    ))}
                  </select>
                </div>

                {archiveSubSections.length > 0 && (
                  <div>
                    <label htmlFor="mbh-adhyaya-select" className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                      Adhyaya / Chapter ({archiveSubSections.length})
                    </label>
                    <select
                      id="mbh-adhyaya-select"
                      value={mahabharataChapter}
                      onChange={(e) => setMahabharataChapter(Number(e.target.value))}
                      className="w-full px-3 py-2 text-xs bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
                    >
                      {archiveSubSections.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.label} ({sub.count} shlokas)
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}

            {selectedScripture === 'ramayana' && (
              <div className="space-y-3">
                <div>
                  <label htmlFor="ram-kanda-select" className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Kanda (1–7)
                  </label>
                  <select
                    id="ram-kanda-select"
                    value={ramayanaKanda}
                    onChange={(e) => {
                      setRamayanaKanda(Number(e.target.value));
                      setRamayanaSarg(1);
                    }}
                    className="w-full px-3 py-2 text-xs bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
                  >
                    {RAMAYANA_KANDAS_META.map((k) => (
                      <option key={k.kanda} value={k.kanda}>
                        {k.title}
                      </option>
                    ))}
                  </select>
                </div>

                {archiveSubSections.length > 0 && (
                  <div>
                    <label htmlFor="ram-sarga-select" className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                      Sarga ({archiveSubSections.length})
                    </label>
                    <select
                      id="ram-sarga-select"
                      value={ramayanaSarg}
                      onChange={(e) => setRamayanaSarg(Number(e.target.value))}
                      className="w-full px-3 py-2 text-xs bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
                    >
                      {archiveSubSections.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.label} ({sub.count} shlokas)
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}

            {selectedScripture === 'upanishads' && (
              <div className="space-y-3">
                <div>
                  <label htmlFor="up-select" className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Upanishad (12 Principal Texts)
                  </label>
                  <select
                    id="up-select"
                    value={upanishadId}
                    onChange={(e) => {
                      setUpanishadId(e.target.value);
                      setUpanishadPart(1);
                    }}
                    className="w-full px-3 py-2 text-xs bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
                  >
                    {UPANISHADS_META.map((u) => (
                      <option key={u.id} value={u.id}>
                        {u.title}
                      </option>
                    ))}
                  </select>
                </div>

                {archiveSubSections.length > 1 && (
                  <div>
                    <label htmlFor="up-part-select" className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                      Section / Valli ({archiveSubSections.length})
                    </label>
                    <select
                      id="up-part-select"
                      value={upanishadPart}
                      onChange={(e) => setUpanishadPart(Number(e.target.value))}
                      className="w-full px-3 py-2 text-xs bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
                    >
                      {archiveSubSections.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}

            {selectedScripture === 'vedas' && (
              <div className="space-y-3">
                <div>
                  <label htmlFor="veda-select" className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Veda Samhita
                  </label>
                  <select
                    id="veda-select"
                    value={vedaId}
                    onChange={(e) => {
                      const nextVeda = e.target.value as
                        | 'rigveda'
                        | 'yajurveda'
                        | 'samaveda'
                        | 'atharvaveda';
                      setVedaId(nextVeda);
                      const meta = VEDAS_META.find((v) => v.id === nextVeda);
                      setVedaSection(meta?.sections[0]?.id || '1');
                      setVedaSub('1');
                    }}
                    className="w-full px-3 py-2 text-xs bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
                  >
                    {VEDAS_META.map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.title}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="veda-sec-select" className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                    Mandala / Kanda / Adhyaya
                  </label>
                  <select
                    id="veda-sec-select"
                    value={vedaSection}
                    onChange={(e) => {
                      setVedaSection(e.target.value);
                      setVedaSub('1');
                    }}
                    className="w-full px-3 py-2 text-xs bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
                  >
                    {VEDAS_META.find((v) => v.id === vedaId)?.sections.map((s) => (
                      <option key={s.id} value={s.id}>
                        {s.label}
                      </option>
                    ))}
                  </select>
                </div>

                {archiveSubSections.length > 1 && (
                  <div>
                    <label htmlFor="veda-sub-select" className="block text-xs font-medium text-stone-700 dark:text-stone-300 mb-1">
                      Sukta / Chapter ({archiveSubSections.length})
                    </label>
                    <select
                      id="veda-sub-select"
                      value={vedaSub}
                      onChange={(e) => setVedaSub(e.target.value)}
                      className="w-full px-3 py-2 text-xs bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
                    >
                      {archiveSubSections.map((sub) => (
                        <option key={sub.id} value={sub.id}>
                          {sub.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Direct Jump to Shloka + Filter Inside Chapter */}
          <div className="pt-4 border-t border-stone-200 dark:border-stone-800 space-y-3">
            <div className="flex items-center justify-between text-xs">
              <span className="font-medium text-stone-700 dark:text-stone-300">
                Shlokas in Section
              </span>
              <span className="font-mono-tabular text-stone-500 dark:text-stone-400">
                {archiveVerses.length}
              </span>
            </div>

            <form onSubmit={handleJumpSubmit} className="flex gap-1.5">
              <input
                type="text"
                value={jumpInput}
                onChange={(e) => setJumpInput(e.target.value)}
                placeholder="Jump to # (e.g. 47)"
                className="flex-1 min-w-0 px-2.5 py-1.5 text-xs bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
              />
              <button
                type="submit"
                className="px-2.5 py-1.5 text-xs font-medium bg-stone-900 dark:bg-stone-100 text-[#FBF9F5] dark:text-stone-900 rounded"
              >
                Go
              </button>
            </form>

            <div className="relative">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-2.5 top-2 pointer-events-none" />
              <input
                type="search"
                value={chapterSearch}
                onChange={(e) => setChapterSearch(e.target.value)}
                placeholder="Filter shlokas here..."
                className="w-full pl-8 pr-2.5 py-1.5 text-xs bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
              />
            </div>

            <div className="max-h-72 overflow-y-auto space-y-1 pr-1">
              {loadingArchive ? (
                <div className="py-6 flex items-center justify-center gap-2 text-xs text-stone-500">
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Loading complete section...
                </div>
              ) : (
                filteredArchiveList.map(({ item, index }) => {
                  const isCurrent = index === activeArchiveIdx;
                  return (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setActiveArchiveIdx(index)}
                      className={`w-full text-left px-2.5 py-2 text-xs rounded transition-colors flex items-center justify-between gap-2 ${
                        isCurrent
                          ? 'bg-[#9A3412] text-[#FBF9F5] font-medium'
                          : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800/60'
                      }`}
                    >
                      <span className="font-mono-tabular truncate">
                        {item.refLabel}
                      </span>
                      <span className="text-[11px] opacity-75 truncate max-w-[110px]">
                        {item.sanskrit.slice(0, 22) || item.english?.slice(0, 22)}
                      </span>
                    </button>
                  );
                })
              )}
            </div>
          </div>
        </aside>

        {/* Main Manuscript & Study Workspace */}
        <main className="lg:col-span-9 space-y-8">
          {/* Workspace Toolbar */}
          <div className="bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md p-4 flex flex-wrap items-center justify-between gap-4">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-stone-500 dark:text-stone-400 mr-1">Scripts:</span>
              <button
                type="button"
                onClick={() => setShowDevanagari((p) => !p)}
                className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                  showDevanagari
                    ? 'bg-stone-900 dark:bg-stone-100 text-[#FBF9F5] dark:text-stone-900 border-stone-900 dark:border-stone-100'
                    : 'border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-400'
                }`}
              >
                Sanskrit (देवनागरी)
              </button>
              <button
                type="button"
                onClick={() => setShowTeluguScript((p) => !p)}
                className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                  showTeluguScript
                    ? 'bg-stone-900 dark:bg-stone-100 text-[#FBF9F5] dark:text-stone-900 border-stone-900 dark:border-stone-100'
                    : 'border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-400'
                }`}
              >
                Telugu Script (తెలుగు)
              </button>
              <button
                type="button"
                onClick={() => setShowIast((p) => !p)}
                className={`px-3 py-1.5 text-xs font-medium rounded border transition-colors whitespace-nowrap shrink-0 ${
                  showIast
                    ? 'bg-stone-900 dark:bg-stone-100 text-[#FBF9F5] dark:text-stone-900 border-stone-900 dark:border-stone-100'
                    : 'border-stone-300 dark:border-stone-700 text-stone-600 dark:text-stone-400'
                }`}
              >
                IAST Phonetics
              </button>
            </div>

            <div className="flex items-center gap-1 p-1 bg-[#F4EFE5] dark:bg-[#25201A] rounded-md">
              {(
                [
                  { id: 'both', label: 'En + Telugu' },
                  { id: 'en', label: 'English' },
                  { id: 'te', label: 'తెలుగు' },
                ] as { id: ExplanationLanguage; label: string }[]
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setExplanationLang(opt.id)}
                  className={`px-3 py-1 text-xs font-medium rounded transition-colors whitespace-nowrap shrink-0 ${
                    explanationLang === opt.id
                      ? 'bg-white dark:bg-[#141210] text-stone-900 dark:text-stone-100 shadow-sm'
                      : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>

          {/* Primary Verse Folio Card (CSS selector 1 target!) */}
          <article className="bg-white dark:bg-[#1B1814] border border-stone-200 dark:border-stone-800 rounded-md p-6 sm:p-10 space-y-8">
            {loadingArchive ? (
              <div className="py-16 flex flex-col items-center justify-center gap-3 text-sm text-stone-500 dark:text-stone-400">
                <Loader2 className="w-6 h-6 animate-spin text-[#9A3412]" />
                <span>Retrieving complete canonical chapter from scripture archive...</span>
              </div>
            ) : archiveError ? (
              <div className="py-12 text-center space-y-3">
                <p className="text-sm text-red-700 dark:text-red-400">{archiveError}</p>
                <button
                  type="button"
                  onClick={() => handleScriptureSwitch(selectedScripture)}
                  className="px-4 py-2 text-xs font-medium bg-stone-900 text-white rounded-md"
                >
                  Retry Archive Load
                </button>
              </div>
            ) : !currentArchiveItem ? (
              <p className="text-sm text-stone-500">Select a chapter or verse from the index rail.</p>
            ) : (
              <>
                {/* Verse Header Metadata & Actions */}
                <div className="flex flex-wrap items-start justify-between gap-4 pb-6 border-b border-stone-200 dark:border-stone-800">
                  <div className="space-y-1.5">
                    <p className="text-xs text-stone-500 dark:text-stone-400">
                      {activeCollection?.title} ·{' '}
                      <span className="font-mono-tabular">
                        Ref {currentArchiveItem.refLabel}
                      </span>{' '}
                      ·{' '}
                      <span className="font-mono-tabular">
                        ({activeArchiveIdx + 1} of {archiveVerses.length})
                      </span>
                    </p>
                    <h1 className="font-display text-2xl sm:text-3xl font-semibold text-stone-900 dark:text-stone-100">
                      {matchingCuratedVerse
                        ? `${matchingCuratedVerse.chapterTitle} — ${matchingCuratedVerse.verseNumber}`
                        : `${activeCollection?.title} · ${currentArchiveItem.refLabel}`}
                    </h1>
                    {archiveHeader && (
                      <p className="text-xs text-[#9A3412] dark:text-[#E07A48] leading-relaxed">
                        {archiveHeader}
                      </p>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-2 relative">
                    <button
                      type="button"
                      onClick={() => onToggleBookmark(trackingId)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                        isBookmarked
                          ? 'bg-[#9A3412] text-[#FBF9F5] border-[#9A3412]'
                          : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-stone-900 dark:hover:border-stone-400'
                      }`}
                    >
                      <Bookmark className="w-3.5 h-3.5" />
                      {isBookmarked ? 'Bookmarked' : 'Bookmark'}
                    </button>

                    <button
                      type="button"
                      onClick={() => setListDropdownOpen((p) => !p)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-stone-900 dark:hover:border-stone-400 transition-colors whitespace-nowrap shrink-0"
                    >
                      <ListPlus className="w-3.5 h-3.5" />
                      Save to List
                    </button>

                    <button
                      type="button"
                      onClick={() => onToggleStudied(trackingId)}
                      className={`inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                        isStudied
                          ? 'bg-emerald-900 dark:bg-emerald-800 text-white border-emerald-900 dark:border-emerald-800'
                          : 'border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-stone-900 dark:hover:border-stone-400'
                      }`}
                    >
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      {isStudied ? 'Studied' : 'Mark Studied'}
                    </button>

                    {matchingCuratedVerse && (
                      <button
                        type="button"
                        onClick={() => onCompareVerse(matchingCuratedVerse.id)}
                        className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium rounded-md border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:border-[#9A3412] hover:text-[#9A3412] dark:hover:text-[#E07A48] transition-colors whitespace-nowrap shrink-0"
                      >
                        <Columns2 className="w-3.5 h-3.5" />
                        Compare
                      </button>
                    )}

                    {listDropdownOpen && (
                      <div className="absolute right-0 top-11 z-20 w-72 bg-white dark:bg-[#211D19] border border-stone-300 dark:border-stone-700 rounded-md shadow-lg p-4 space-y-3">
                        <p className="text-xs font-semibold text-stone-900 dark:text-stone-100">
                          Add to Reading List
                        </p>
                        <div className="space-y-1.5 max-h-40 overflow-y-auto">
                          {readingLists.map((list) => {
                            const checked = list.verseIds.includes(trackingId);
                            return (
                              <label
                                key={list.id}
                                className="flex items-center gap-2 text-xs text-stone-700 dark:text-stone-300 cursor-pointer py-1"
                              >
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => onToggleVerseInList(list.id, trackingId)}
                                  className="accent-[#9A3412]"
                                />
                                <span className="truncate">{list.name}</span>
                              </label>
                            );
                          })}
                        </div>
                        <form
                          onSubmit={(e) => {
                            e.preventDefault();
                            if (!newListName.trim()) return;
                            onCreateReadingList(newListName, 'Custom reading list', trackingId);
                            setNewListName('');
                          }}
                          className="pt-2 border-t border-stone-200 dark:border-stone-800 flex gap-2"
                        >
                          <input
                            type="text"
                            value={newListName}
                            onChange={(e) => setNewListName(e.target.value)}
                            placeholder="New list name..."
                            className="flex-1 min-w-0 px-2.5 py-1.5 text-xs bg-[#FBF9F5] dark:bg-[#141210] border border-stone-300 dark:border-stone-700 rounded text-stone-900 dark:text-stone-100"
                          />
                          <button
                            type="submit"
                            aria-label="Create reading list"
                            className="px-2.5 py-1.5 text-xs bg-[#9A3412] text-white rounded hover:bg-[#7C2D12]"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </form>
                      </div>
                    )}
                  </div>
                </div>

                {/* Verse Display in Sanskrit Devanagari, Telugu Script & IAST */}
                <div className="space-y-6">
                  {showDevanagari && devanagariLines.length > 0 && (
                    <div className="space-y-2">
                      <p className="text-[11px] uppercase tracking-widest text-stone-400">
                        Sanskrit Devanagari
                      </p>
                      <div className="space-y-2">
                        {devanagariLines.map((line, idx) => (
                          <p
                            key={idx}
                            className={`font-devanagari text-2xl sm:text-[1.8rem] leading-[1.65] transition-colors rounded px-2 -mx-2 ${
                              activeLineIdx === idx
                                ? 'bg-[#F4EFE5] dark:bg-[#2A231C] text-[#9A3412] dark:text-[#E07A48]'
                                : 'text-stone-900 dark:text-stone-100'
                            }`}
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {showTeluguScript && teluguLines.length > 0 && (
                    <div className="space-y-2 pt-2">
                      <p className="text-[11px] uppercase tracking-widest text-stone-400">
                        Sanskrit in Telugu Script (తెలుగు లిపి)
                      </p>
                      <div className="space-y-1.5">
                        {teluguLines.map((line, idx) => (
                          <p
                            key={idx}
                            className={`font-telugu text-xl sm:text-2xl leading-[1.65] transition-colors rounded px-2 -mx-2 ${
                              activeLineIdx === idx
                                ? 'bg-[#F4EFE5] dark:bg-[#2A231C] text-[#9A3412] dark:text-[#E07A48]'
                                : 'text-stone-800 dark:text-stone-200'
                            }`}
                          >
                            {line}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}

                  {showIast && iastLines.length > 0 && (
                    <div className="space-y-1.5 pt-2">
                      <p className="text-[11px] uppercase tracking-widest text-stone-400">
                        IAST Transliteration
                      </p>
                      {iastLines.map((line, idx) => (
                        <p
                          key={idx}
                          className={`text-base sm:text-lg italic leading-relaxed transition-colors ${
                            activeLineIdx === idx
                              ? 'text-[#9A3412] dark:text-[#E07A48] font-medium'
                              : 'text-stone-600 dark:text-stone-400'
                          }`}
                        >
                          {line}
                        </p>
                      ))}
                    </div>
                  )}
                </div>

                {/* Audio Recitation & Chandas Studio */}
                <div className="p-5 bg-[#F7F3EA] dark:bg-[#15120F] border border-stone-200 dark:border-stone-800 rounded-md space-y-4">
                  <div className="flex flex-wrap items-center justify-between gap-4">
                    <div className="flex flex-wrap items-center gap-3">
                      <button
                        type="button"
                        onClick={handlePlayToggle}
                        className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold rounded-md bg-[#9A3412] hover:bg-[#7C2D12] text-[#FBF9F5] transition-colors"
                      >
                        {isPlaying ? (
                          <>
                            <Square className="w-3.5 h-3.5" />
                            Stop Recitation
                          </>
                        ) : (
                          <>
                            <Play className="w-3.5 h-3.5" />
                            Recite Shloka
                          </>
                        )}
                      </button>

                      <label className="inline-flex items-center gap-2 text-xs text-stone-700 dark:text-stone-300 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={withDrone}
                          onChange={(e) => setWithDrone(e.target.checked)}
                          className="accent-[#9A3412]"
                        />
                        Tanpura Resonance (Sa-Pa-Sa)
                      </label>
                    </div>

                    <div className="flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400">
                      <span>Pace:</span>
                      {[0.75, 1.0, 1.25].map((r) => (
                        <button
                          key={r}
                          type="button"
                          onClick={() => setPlaybackRate(r)}
                          className={`px-2.5 py-1 rounded font-mono-tabular transition-colors ${
                            playbackRate === r
                              ? 'bg-stone-900 dark:bg-stone-100 text-[#FBF9F5] dark:text-stone-900'
                              : 'bg-white dark:bg-[#1F1B17] border border-stone-300 dark:border-stone-700'
                          }`}
                        >
                          {r}×
                        </button>
                      ))}
                    </div>
                  </div>

                  {matchingCuratedVerse && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-3 border-t border-stone-200 dark:border-stone-800 text-xs">
                      <div>
                        <span className="font-semibold text-stone-800 dark:text-stone-200">
                          Chandas (Meter):
                        </span>{' '}
                        <span className="text-stone-600 dark:text-stone-400">
                          {matchingCuratedVerse.chandas} — {matchingCuratedVerse.chandasPattern}
                        </span>
                      </div>
                      <div>
                        <span className="font-semibold text-stone-800 dark:text-stone-200">
                          Pronunciation Guide:
                        </span>{' '}
                        <span className="text-stone-600 dark:text-stone-400">
                          {matchingCuratedVerse.pronunciationNotes}
                        </span>
                      </div>
                    </div>
                  )}
                </div>

                {/* Interactive Word-by-Word Explorer */}
                {displayWords.length > 0 && (
                  <div className="space-y-4 pt-2">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <div>
                        <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
                          Word-by-Word Pronunciation & Script Explorer
                        </h2>
                        <p className="text-xs text-stone-500 dark:text-stone-400 mt-0.5">
                          Select any Sanskrit word to hear it aloud and view its Telugu script and IAST phonetics.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowAllWordsTable((p) => !p)}
                        className="text-xs font-medium text-[#9A3412] dark:text-[#E07A48] hover:underline underline-offset-4"
                      >
                        {showAllWordsTable ? 'Hide Word Table' : 'Show Word Table'}
                      </button>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {displayWords.map((word, idx) => {
                        const active = idx === selectedWordIdx;
                        return (
                          <button
                            key={`${word.iast}-${idx}`}
                            type="button"
                            onClick={() => {
                              setSelectedWordIdx(idx);
                              recitationEngine.speakWord(word.sanskrit, 0.85);
                            }}
                            className={`px-3.5 py-2 rounded-md border text-left transition-colors ${
                              active
                                ? 'bg-[#9A3412] text-[#FBF9F5] border-[#9A3412]'
                                : 'bg-[#FBF9F5] dark:bg-[#15120F] border-stone-200 dark:border-stone-800 text-stone-800 dark:text-stone-200 hover:border-[#9A3412]'
                            }`}
                          >
                            <span className="block font-devanagari text-base leading-tight">
                              {word.sanskrit}
                            </span>
                            <span
                              className={`block text-[11px] mt-0.5 ${
                                active ? 'text-[#FDE8D8]' : 'text-stone-500 dark:text-stone-400'
                              }`}
                            >
                              {word.iast}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {selectedWord && (
                      <div className="p-5 border border-stone-200 dark:border-stone-800 rounded-md bg-[#FAF7F0] dark:bg-[#171411] grid grid-cols-1 md:grid-cols-12 gap-5 items-center">
                        <div className="md:col-span-5 space-y-1">
                          <div className="flex items-center gap-3">
                            <span className="font-devanagari text-2xl text-stone-900 dark:text-stone-100">
                              {selectedWord.sanskrit}
                            </span>
                            <button
                              type="button"
                              onClick={() => recitationEngine.speakWord(selectedWord.sanskrit, 0.8)}
                              aria-label={`Pronounce ${selectedWord.iast}`}
                              className="p-1.5 rounded border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300 hover:text-[#9A3412]"
                            >
                              <Volume2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                          <p className="font-telugu text-base text-[#9A3412] dark:text-[#E07A48]">
                            {selectedWord.telugu}
                          </p>
                          <p className="text-xs italic text-stone-500 dark:text-stone-400">
                            {selectedWord.iast} · {selectedWord.grammar}
                          </p>
                        </div>

                        <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                          <div>
                            <p className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                              Meaning & Notes
                            </p>
                            <p className="font-medium text-stone-900 dark:text-stone-100 mt-1">
                              {selectedWord.meaningEn}
                            </p>
                            <p className="text-xs text-stone-500 dark:text-stone-400 mt-1">
                              {selectedWord.root}
                            </p>
                          </div>
                          <div>
                            <p className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400">
                              తెలుగు లిపి / అర్థం
                            </p>
                            <p className="font-telugu text-base text-stone-900 dark:text-stone-100 mt-1">
                              {selectedWord.meaningTe}
                            </p>
                          </div>
                        </div>
                      </div>
                    )}

                    {showAllWordsTable && (
                      <div className="overflow-x-auto border border-stone-200 dark:border-stone-800 rounded-md">
                        <table className="w-full text-left text-xs">
                          <thead className="bg-[#F4EFE5] dark:bg-[#231F1A] text-stone-700 dark:text-stone-300 border-b border-stone-200 dark:border-stone-800">
                            <tr>
                              <th className="py-2.5 px-3 font-semibold">Sanskrit</th>
                              <th className="py-2.5 px-3 font-semibold">Telugu</th>
                              <th className="py-2.5 px-3 font-semibold">IAST</th>
                              <th className="py-2.5 px-3 font-semibold">Meaning</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-stone-200 dark:divide-stone-800">
                            {displayWords.map((w, i) => (
                              <tr key={i} className="hover:bg-stone-50 dark:hover:bg-stone-900/40">
                                <td className="py-2.5 px-3 font-devanagari text-sm">{w.sanskrit}</td>
                                <td className="py-2.5 px-3 font-telugu text-sm">{w.telugu}</td>
                                <td className="py-2.5 px-3 italic text-stone-600 dark:text-stone-400">
                                  {w.iast}
                                </td>
                                <td className="py-2.5 px-3 text-stone-800 dark:text-stone-200">
                                  {w.meaningEn}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}

                    {currentArchiveItem.wordMeanings && (
                      <div className="p-4 bg-[#FAF7F0] dark:bg-[#161310] border border-stone-200 dark:border-stone-800 rounded-md">
                        <p className="text-[11px] uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                          Valmiki Ramayana Word-by-Word Glossary
                        </p>
                        <p className="text-xs leading-relaxed text-stone-700 dark:text-stone-300">
                          {currentArchiveItem.wordMeanings}
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Translations & Explanations */}
                {(matchingCuratedVerse || currentArchiveItem.english) && (
                  <div className="pt-6 border-t border-stone-200 dark:border-stone-800 space-y-6">
                    <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
                      Translations & Explanations
                    </h2>

                    {matchingCuratedVerse ? (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {(explanationLang === 'en' || explanationLang === 'both') && (
                          <div className="space-y-4">
                            <div>
                              <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                                Philosophical Translation (English)
                              </p>
                              <p className="text-base leading-relaxed text-stone-900 dark:text-stone-100 font-medium">
                                {matchingCuratedVerse.translations.philosophical}
                              </p>
                            </div>
                            <div>
                              <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                                Literal Rendering
                              </p>
                              <p className="text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                                {matchingCuratedVerse.translations.literal}
                              </p>
                            </div>
                            <div className="pt-3 border-t border-stone-200 dark:border-stone-800">
                              <p className="text-xs uppercase tracking-wider text-[#9A3412] dark:text-[#E07A48] mb-1.5">
                                Deeper Explanation
                              </p>
                              <p className="text-sm leading-[1.75] text-stone-700 dark:text-stone-300">
                                {matchingCuratedVerse.explanationEn}
                              </p>
                            </div>
                          </div>
                        )}

                        {(explanationLang === 'te' || explanationLang === 'both') && (
                          <div className="space-y-4">
                            <div>
                              <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                                తెలుగు తాత్పర్యం (Telugu Meaning)
                              </p>
                              <p className="font-telugu text-base leading-relaxed text-stone-900 dark:text-stone-100 font-medium">
                                {matchingCuratedVerse.translations.telugu}
                              </p>
                            </div>
                            <div className="pt-3 border-t border-stone-200 dark:border-stone-800">
                              <p className="text-xs uppercase tracking-wider text-[#9A3412] dark:text-[#E07A48] mb-1.5">
                                తెలుగు వివరణ (Detailed Explanation)
                              </p>
                              <p className="font-telugu text-sm leading-[1.85] text-stone-700 dark:text-stone-300">
                                {matchingCuratedVerse.explanationTe}
                              </p>
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400">
                          English Translation
                        </p>
                        <p className="text-base leading-relaxed text-stone-800 dark:text-stone-200">
                          {currentArchiveItem.english}
                        </p>
                      </div>
                    )}

                    {matchingCuratedVerse && (
                      <div className="py-5 border-y border-stone-200 dark:border-stone-800">
                        <p className="text-xs uppercase tracking-wider text-stone-500 dark:text-stone-400 mb-1">
                          Connecting Ancient Wisdom to Modern Life
                        </p>
                        <p className="font-display text-xl italic text-stone-900 dark:text-stone-100">
                          "{matchingCuratedVerse.modernReflection}"
                        </p>
                      </div>
                    )}
                  </div>
                )}

                {/* Scholarly & Philosophical Commentaries */}
                {(mergedCommentaries.length > 0 || loadingDetail) && (
                  <div className="space-y-4 pt-2">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <h2 className="font-display text-2xl font-semibold text-stone-900 dark:text-stone-100">
                        Scholarly Commentaries & Interpretations
                      </h2>
                      {loadingDetail && (
                        <span className="inline-flex items-center gap-1.5 text-xs text-stone-500">
                          <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          Loading classical Bhashyas...
                        </span>
                      )}
                    </div>

                    {mergedCommentaries.length > 0 && (
                      <>
                        <div className="flex flex-wrap gap-2">
                          {mergedCommentaries.map((comm, idx) => (
                            <button
                              key={`${comm.tradition}-${idx}`}
                              type="button"
                              onClick={() => setActiveCommentaryIdx(idx)}
                              className={`px-3.5 py-2 text-xs font-medium rounded-md border transition-colors whitespace-nowrap shrink-0 ${
                                activeCommentaryIdx === idx
                                  ? 'bg-stone-900 dark:bg-stone-100 text-[#FBF9F5] dark:text-stone-900 border-stone-900 dark:border-stone-100'
                                  : 'bg-white dark:bg-[#15120F] border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-300'
                              }`}
                            >
                              {comm.tradition}
                            </button>
                          ))}
                        </div>

                        {mergedCommentaries[activeCommentaryIdx] && (
                          <div className="p-6 bg-[#FAF7F0] dark:bg-[#161310] border border-stone-200 dark:border-stone-800 rounded-md space-y-3">
                            <p className="text-xs font-medium text-stone-500 dark:text-stone-400">
                              {mergedCommentaries[activeCommentaryIdx].tradition} ·{' '}
                              {mergedCommentaries[activeCommentaryIdx].scholar}
                            </p>
                            <p className="text-sm leading-relaxed text-stone-800 dark:text-stone-200 whitespace-pre-line">
                              {mergedCommentaries[activeCommentaryIdx].textEn}
                            </p>
                            {mergedCommentaries[activeCommentaryIdx].textTe && (
                              <p className="font-telugu text-sm leading-relaxed text-stone-700 dark:text-stone-300 pt-2 border-t border-stone-200 dark:border-stone-800">
                                {mergedCommentaries[activeCommentaryIdx].textTe}
                              </p>
                            )}
                          </div>
                        )}
                      </>
                    )}
                  </div>
                )}

                {/* Related Topics & Sequential Shloka Stepping */}
                <div className="pt-6 border-t border-stone-200 dark:border-stone-800 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap items-center gap-3 text-xs text-stone-600 dark:text-stone-400">
                    {matchingCuratedVerse ? (
                      <>
                        <span>Philosophical Themes:</span>
                        {matchingCuratedVerse.topics.map((topic, idx) => (
                          <span key={topic} className="inline-flex items-center gap-2">
                            {idx > 0 && <span aria-hidden="true">·</span>}
                            <button
                              type="button"
                              onClick={() => onOpenTopic(topic)}
                              className="capitalize font-medium text-[#9A3412] dark:text-[#E07A48] hover:underline underline-offset-4"
                            >
                              {topic}
                            </button>
                          </span>
                        ))}
                      </>
                    ) : (
                      <span className="font-mono-tabular">
                        Complete Archive · Shloka {activeArchiveIdx + 1} / {archiveVerses.length}
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      disabled={activeArchiveIdx <= 0}
                      onClick={() => setActiveArchiveIdx((i) => Math.max(0, i - 1))}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-stone-300 dark:border-stone-700 rounded-md disabled:opacity-40 hover:border-stone-900 dark:hover:border-stone-400"
                    >
                      <ArrowLeft className="w-3.5 h-3.5" />
                      Previous Shloka
                    </button>
                    <button
                      type="button"
                      disabled={activeArchiveIdx >= archiveVerses.length - 1}
                      onClick={() =>
                        setActiveArchiveIdx((i) => Math.min(archiveVerses.length - 1, i + 1))
                      }
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 text-xs font-medium border border-stone-300 dark:border-stone-700 rounded-md disabled:opacity-40 hover:border-stone-900 dark:hover:border-stone-400"
                    >
                      Next Shloka
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </>
            )}
          </article>
        </main>
      </div>
    </div>
  );
}
