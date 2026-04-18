import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { config } from "../config.js";
import type {
  Ayah,
  RawChapter,
  RawIndexItem,
  Surah,
  SurahSummary,
} from "../types/quran.js";

let indexCache: SurahSummary[] | null = null;
const surahCache = new Map<number, Surah>();

function toSummary(item: RawIndexItem): SurahSummary {
  return {
    id: item.id,
    name: item.name,
    transliteration: item.transliteration,
    translation: item.translation,
    type: item.type,
    totalVerses: item.total_verses,
  };
}

function toAyah(v: RawChapter["verses"][number]): Ayah {
  return {
    id: v.id,
    text: v.text,
    translation: v.translation,
    transliteration: v.transliteration,
  };
}

export async function loadIndex(): Promise<SurahSummary[]> {
  if (indexCache) return indexCache;
  const raw = await readFile(join(config.dataDir, "index.json"), "utf8");
  const parsed = JSON.parse(raw) as RawIndexItem[];
  indexCache = parsed.map(toSummary);
  return indexCache;
}

export async function loadSurah(id: number): Promise<Surah | null> {
  if (!Number.isInteger(id) || id < 1 || id > 114) return null;
  const cached = surahCache.get(id);
  if (cached) return cached;

  const path = join(config.dataDir, "chapters", `${id}.json`);
  let raw: string;
  try {
    raw = await readFile(path, "utf8");
  } catch {
    return null;
  }
  const parsed = JSON.parse(raw) as RawChapter;
  const surah: Surah = {
    id: parsed.id,
    name: parsed.name,
    transliteration: parsed.transliteration,
    translation: parsed.translation,
    type: parsed.type,
    totalVerses: parsed.total_verses,
    verses: parsed.verses.map(toAyah),
  };
  surahCache.set(id, surah);
  return surah;
}

export async function loadAllSurahs(): Promise<Surah[]> {
  const index = await loadIndex();
  const surahs: Surah[] = [];
  for (const s of index) {
    const full = await loadSurah(s.id);
    if (full) surahs.push(full);
  }
  return surahs;
}
