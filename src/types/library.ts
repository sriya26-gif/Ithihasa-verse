export type ScriptureId = 'bhagavad-gita' | 'mahabharata' | 'ramayana' | 'upanishads' | 'vedas';

export type PhilosophyTopicId = 'dharma' | 'karma' | 'moksha' | 'bhakti' | 'yoga' | 'jnana';

export type NavSection = 'library' | 'compare' | 'topics' | 'learn' | 'saved';

export type ExplanationLanguage = 'en' | 'te' | 'both';

export interface WordAnalysis {
  sanskrit: string;
  iast: string;
  telugu: string;
  grammar: string;
  root: string;
  meaningEn: string;
  meaningTe: string;
}

export interface VerseTranslations {
  literal: string;
  philosophical: string;
  modern: string;
  telugu: string;
}

export interface ScholarlyCommentary {
  tradition: string;
  scholar: string;
  summaryEn: string;
  summaryTe: string;
}

export interface Verse {
  id: string;
  accessionCode: string;
  scriptureId: ScriptureId;
  chapterId: string;
  chapterTitle: string;
  chapterTitleTelugu: string;
  verseNumber: string;
  sanskritDevanagari: string;
  iast: string;
  teluguScript: string;
  chandas: string;
  chandasPattern: string;
  pronunciationNotes: string;
  wordByWord: WordAnalysis[];
  translations: VerseTranslations;
  explanationEn: string;
  explanationTe: string;
  commentaries: ScholarlyCommentary[];
  topics: PhilosophyTopicId[];
  modernReflection: string;
}

export interface Chapter {
  id: string;
  scriptureId: ScriptureId;
  numberLabel: string;
  title: string;
  titleTelugu: string;
  subtitle: string;
  overviewEn: string;
  overviewTe: string;
}

export interface ScriptureCollection {
  id: ScriptureId;
  title: string;
  sanskritTitle: string;
  teluguTitle: string;
  era: string;
  tradition: string;
  coverImage: string;
  shortDescription: string;
  fullDescription: string;
  chaptersCountLabel: string;
}

export interface PhilosophyTopic {
  id: PhilosophyTopicId;
  name: string;
  sanskrit: string;
  telugu: string;
  etymology: string;
  summaryEn: string;
  summaryTe: string;
  corePrinciples: string[];
  scripturalArc: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  sanskritPrompt?: string;
  teluguPrompt?: string;
  options: string[];
  correctIndex: number;
  explanationEn: string;
  explanationTe: string;
  relatedVerseId: string;
  topic: PhilosophyTopicId;
}

export interface ReadingList {
  id: string;
  name: string;
  description: string;
  verseIds: string[];
  createdAt: string;
}

export interface ReadingHistoryEntry {
  verseId: string;
  visitedAt: string;
}
