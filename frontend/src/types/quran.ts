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

export interface SearchResponse {
  query: string;
  count?: number;
  results: SearchHit[];
}
