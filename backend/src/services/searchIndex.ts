import { loadAllSurahs } from "./quranRepository.js";
import type { SearchHit } from "../types/quran.js";

interface IndexedDoc {
  surahId: number;
  ayahId: number;
  surahName: string;
  surahTransliteration: string;
  text: string;
  translation: string;
  translationLower: string;
}

let docs: IndexedDoc[] = [];
let ready = false;

export async function buildSearchIndex(): Promise<void> {
  const surahs = await loadAllSurahs();
  const out: IndexedDoc[] = [];
  for (const s of surahs) {
    for (const v of s.verses) {
      out.push({
        surahId: s.id,
        ayahId: v.id,
        surahName: s.name,
        surahTransliteration: s.transliteration,
        text: v.text,
        translation: v.translation,
        translationLower: v.translation.toLowerCase(),
      });
    }
  }
  docs = out;
  ready = true;
}

function tokenize(q: string): string[] {
  return q
    .toLowerCase()
    .split(/[^a-z0-9']+/)
    .filter((t) => t.length > 0);
}

export function search(query: string, limit = 50): SearchHit[] {
  if (!ready) throw new Error("Search index not built");
  const trimmed = query.trim();
  if (!trimmed) return [];

  const tokens = tokenize(trimmed);
  if (tokens.length === 0) return [];

  const hits: SearchHit[] = [];

  for (const d of docs) {
    let matched = 0;
    let firstIdx = Infinity;
    for (const t of tokens) {
      const idx = d.translationLower.indexOf(t);
      if (idx >= 0) {
        matched += 1;
        if (idx < firstIdx) firstIdx = idx;
      }
    }
    if (matched === tokens.length) {
      const lengthPenalty = d.translation.length / 500;
      const score = matched * 10 - lengthPenalty - firstIdx / 1000;
      hits.push({
        surahId: d.surahId,
        surahName: d.surahName,
        surahTransliteration: d.surahTransliteration,
        ayahId: d.ayahId,
        text: d.text,
        translation: d.translation,
        score: Number(score.toFixed(3)),
      });
    }
  }

  hits.sort((a, b) => b.score - a.score);
  return hits.slice(0, limit);
}
