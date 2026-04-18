"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Search as SearchIcon } from "lucide-react";
import { searchAyahs } from "@/services/search";
import { routes } from "@/routes";
import { ARABIC_FONT_CSS } from "@/constants";
import { useSettings } from "@/hooks/use-settings";
import { useDebouncedValue } from "@/hooks/use-debounced-value";
import { Input } from "@/components/ui/input";
import type { SearchHit } from "@/types";

export function SearchView() {
  const [query, setQuery] = useState("");
  const debounced = useDebouncedValue(query, 250);
  const [results, setResults] = useState<SearchHit[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [hasSearched, setHasSearched] = useState(false);
  const { settings } = useSettings();

  useEffect(() => {
    const q = debounced.trim();
    if (!q) {
      setResults([]);
      setHasSearched(false);
      setError(null);
      return;
    }
    let cancelled = false;
    setLoading(true);
    setError(null);
    searchAyahs(q, 50)
      .then((res) => {
        if (cancelled) return;
        setResults(res.results);
        setHasSearched(true);
      })
      .catch(() => {
        if (cancelled) return;
        setError("Search failed. Make sure the API is running.");
      })
      .finally(() => {
        if (!cancelled) setLoading(false);
      });
    return () => {
      cancelled = true;
    };
  }, [debounced]);

  return (
    <div className="space-y-6">
      <section>
        <h1 className="text-2xl font-semibold">Search</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          Find ayahs by English translation.
        </p>
        <div className="mt-4 flex items-center gap-2 rounded-xl border bg-card px-4 py-2 shadow-sm focus-within:border-primary/60 focus-within:ring-1 focus-within:ring-primary/60">
          <SearchIcon className="h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="e.g. mercy, patience, guidance..."
            className="border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
          />
          {loading ? (
            <span className="text-xs text-muted-foreground">Searching…</span>
          ) : null}
        </div>
      </section>

      {error ? (
        <div className="rounded-lg border border-destructive/30 bg-destructive/10 p-4 text-sm text-destructive">
          {error}
        </div>
      ) : null}

      {hasSearched && !loading && results.length === 0 && !error ? (
        <div className="rounded-lg border bg-card p-6 text-center text-sm text-muted-foreground">
          No results for <span className="font-medium">“{query}”</span>.
        </div>
      ) : null}

      {results.length > 0 ? (
        <div className="space-y-3">
          <p className="text-xs text-muted-foreground">
            {results.length} result{results.length === 1 ? "" : "s"}
          </p>
          {results.map((hit) => (
            <Link
              key={`${hit.surahId}-${hit.ayahId}`}
              href={routes.ayah(hit.surahId, hit.ayahId)}
              className="block rounded-xl border bg-card p-4 shadow-sm transition hover:border-primary/50 hover:shadow-md"
            >
              <div className="mb-2 flex items-center justify-between text-xs text-muted-foreground">
                <span>
                  {hit.surahTransliteration} · {hit.surahId}:{hit.ayahId}
                </span>
                <span
                  dir="rtl"
                  style={{ fontFamily: ARABIC_FONT_CSS[settings.arabicFont] }}
                >
                  {hit.surahName}
                </span>
              </div>
              <p
                className="arabic"
                dir="rtl"
                style={{ fontFamily: ARABIC_FONT_CSS[settings.arabicFont] }}
              >
                {hit.text}
              </p>
              <p className="translation mt-2 text-foreground/80">
                <Highlight text={hit.translation} query={query} />
              </p>
            </Link>
          ))}
        </div>
      ) : null}
    </div>
  );
}

function Highlight({ text, query }: { text: string; query: string }) {
  const q = query.trim();
  if (!q) return <>{text}</>;
  const parts = q
    .split(/\s+/)
    .filter(Boolean)
    .map((p) => p.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  if (parts.length === 0) return <>{text}</>;
  const re = new RegExp(`(${parts.join("|")})`, "ig");
  const segs = text.split(re);
  return (
    <>
      {segs.map((s, i) =>
        re.test(s) ? (
          <mark key={i} className="rounded bg-yellow-200/60 px-0.5">
            {s}
          </mark>
        ) : (
          <span key={i}>{s}</span>
        ),
      )}
    </>
  );
}
