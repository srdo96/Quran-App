"use client";

import { ARABIC_FONT_CSS } from "@/constants";
import { useSettings } from "@/hooks/use-settings";
import type { Ayah } from "@/types";

export function AyahBlock({
  ayah,
  surahId,
}: {
  ayah: Ayah;
  surahId: number;
}) {
  const { settings } = useSettings();
  return (
    <article
      id={`ayah-${ayah.id}`}
      className="scroll-mt-20 rounded-xl border bg-card p-5 shadow-sm"
    >
      <div className="mb-3 flex items-center gap-3">
        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
          {surahId}:{ayah.id}
        </div>
        <span className="text-xs text-muted-foreground">Verse {ayah.id}</span>
      </div>
      <p
        className="arabic"
        dir="rtl"
        style={{ fontFamily: ARABIC_FONT_CSS[settings.arabicFont] }}
      >
        {ayah.text}
      </p>
      <p className="translation mt-4 text-foreground/80">{ayah.translation}</p>
      {ayah.transliteration ? (
        <p className="mt-2 text-xs italic text-muted-foreground">
          {ayah.transliteration}
        </p>
      ) : null}
    </article>
  );
}
