export type SurahType = "meccan" | "medinan";

export interface SurahSummary {
  id: number;
  name: string;
  transliteration: string;
  translation: string;
  type: SurahType;
  totalVerses: number;
}

export interface Ayah {
  id: number;
  text: string;
  translation: string;
  transliteration: string;
}

export interface Surah extends SurahSummary {
  verses: Ayah[];
}

export interface SearchHit {
  surahId: number;
  surahName: string;
  surahTransliteration: string;
  ayahId: number;
  text: string;
  translation: string;
  score: number;
}

export interface RawIndexItem {
  id: number;
  name: string;
  transliteration: string;
  translation: string;
  type: SurahType;
  total_verses: number;
  link?: string;
}

export interface RawVerse {
  id: number;
  text: string;
  translation: string;
  transliteration: string;
}

export interface RawChapter {
  id: number;
  name: string;
  transliteration: string;
  translation: string;
  type: SurahType;
  total_verses: number;
  verses: RawVerse[];
}
