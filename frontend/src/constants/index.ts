import type { ArabicFontId, Settings } from "@/types";

export const APP_NAME = "QuranApp";
export const APP_DESCRIPTION =
  "Read the Quran: all 114 surahs with Arabic text and English translation. Search by translation. Adjustable fonts.";

export const TOTAL_SURAHS = 114;

export const SETTINGS_STORAGE_KEY = "quran-app.settings.v1";

export const DEFAULT_SETTINGS: Settings = {
  arabicFont: "amiri",
  arabicFontSize: 30,
  translationFontSize: 16,
};

export const ARABIC_FONTS: Array<{
  id: ArabicFontId;
  label: string;
  cssVar: string;
  sample: string;
}> = [
  {
    id: "amiri",
    label: "Amiri",
    cssVar: "var(--font-amiri)",
    sample: "بِسْمِ ٱللَّهِ",
  },
  {
    id: "scheherazade",
    label: "Scheherazade New",
    cssVar: "var(--font-scheherazade)",
    sample: "بِسْمِ ٱللَّهِ",
  },
  {
    id: "noto",
    label: "Noto Naskh Arabic",
    cssVar: "var(--font-noto-naskh)",
    sample: "بِسْمِ ٱللَّهِ",
  },
];

export const ARABIC_FONT_CSS: Record<ArabicFontId, string> = {
  amiri: "var(--font-amiri)",
  scheherazade: "var(--font-scheherazade)",
  noto: "var(--font-noto-naskh)",
};

export const FONT_SIZE_RANGE = {
  arabic: { min: 18, max: 56, step: 1 },
  translation: { min: 12, max: 28, step: 1 },
};
