import Link from "next/link";
import { routes } from "@/routes";
import type { SurahSummary } from "@/types";

export function SurahCard({ surah }: { surah: SurahSummary }) {
  return (
    <Link
      href={routes.surah(surah.id)}
      className="group flex items-center gap-4 rounded-xl border bg-card p-4 shadow-sm transition hover:border-primary/50 hover:shadow-md"
    >
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary group-hover:bg-primary/20">
        {surah.id}
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-baseline justify-between gap-3">
          <h3 className="truncate text-base font-semibold">
            {surah.transliteration}
          </h3>
          <p
            className="shrink-0 text-xl"
            dir="rtl"
            style={{ fontFamily: "var(--font-arabic, var(--font-amiri))" }}
          >
            {surah.name}
          </p>
        </div>
        <div className="mt-0.5 flex items-center gap-2 text-xs text-muted-foreground">
          <span className="capitalize">{surah.type}</span>
          <span>•</span>
          <span>{surah.totalVerses} verses</span>
          <span>•</span>
          <span className="truncate">{surah.translation}</span>
        </div>
      </div>
    </Link>
  );
}
