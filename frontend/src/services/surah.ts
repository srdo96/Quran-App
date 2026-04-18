/**
 * Surah service — calls the backend API via the proxy layer.
 * Used for both SSG (build time) and runtime RSC/client paths.
 */
import { proxyJson } from "@/proxy";
import type { Ayah, Surah, SurahSummary } from "@/types";

export async function getSurahs(): Promise<SurahSummary[]> {
  const data = await proxyJson<{ surahs: SurahSummary[] }>("/surahs", {
    cache: "force-cache",
  });
  return data.surahs;
}

export async function getSurah(id: number): Promise<Surah> {
  const data = await proxyJson<{ surah: Surah }>(`/surahs/${id}`, {
    cache: "force-cache",
  });
  return data.surah;
}

export async function getSurahWithAyahs(
  id: number,
): Promise<{ surah: SurahSummary; ayahs: Ayah[] }> {
  return await proxyJson<{ surah: SurahSummary; ayahs: Ayah[] }>(
    `/surahs/${id}/ayahs`,
    { cache: "force-cache" },
  );
}
