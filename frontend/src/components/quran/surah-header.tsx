"use client";

import Link from "next/link";
import { ARABIC_FONT_CSS, TOTAL_SURAHS } from "@/constants";
import { routes } from "@/routes";
import { useSettings } from "@/hooks/use-settings";
import type { SurahSummary } from "@/types";

export function SurahHeader({ surah }: { surah: SurahSummary }) {
  const { settings } = useSettings();
  const prev = surah.id > 1 ? surah.id - 1 : null;
  const next = surah.id < TOTAL_SURAHS ? surah.id + 1 : null;

  return (
    <header className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-6 text-primary-foreground shadow-md sm:p-8">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider opacity-80">
            Surah {surah.id}
          </p>
          <h1 className="mt-1 text-2xl font-semibold sm:text-3xl">
            {surah.transliteration}
          </h1>
          <p className="mt-0.5 text-sm opacity-90">{surah.translation}</p>
          <p className="mt-3 text-xs opacity-80">
            <span className="capitalize">{surah.type}</span>
            <span className="mx-2">•</span>
            {surah.totalVerses} verses
          </p>
        </div>
        <p
          className="text-4xl sm:text-5xl"
          dir="rtl"
          style={{ fontFamily: ARABIC_FONT_CSS[settings.arabicFont] }}
        >
          {surah.name}
        </p>
      </div>

      <nav className="mt-6 flex items-center justify-between text-sm">
        {prev ? (
          <Link
            href={routes.surah(prev)}
            className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-white/20"
          >
            ← Surah {prev}
          </Link>
        ) : (
          <span />
        )}
        <Link
          href={routes.home}
          className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-white/20"
        >
          All Surahs
        </Link>
        {next ? (
          <Link
            href={routes.surah(next)}
            className="rounded-lg bg-white/10 px-3 py-1.5 hover:bg-white/20"
          >
            Surah {next} →
          </Link>
        ) : (
          <span />
        )}
      </nav>
    </header>
  );
}
