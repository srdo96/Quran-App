import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { SurahHeader } from "@/components/quran/surah-header";
import { AyahBlock } from "@/components/quran/ayah-block";
import { getSurahWithAyahs } from "@/services/surah";
import { ProxyError } from "@/proxy";
import { TOTAL_SURAHS } from "@/constants";

export const dynamic = "force-static";
export const dynamicParams = false;
export const revalidate = false;

export function generateStaticParams() {
  return Array.from({ length: TOTAL_SURAHS }, (_, i) => ({
    surahId: String(i + 1),
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ surahId: string }>;
}): Promise<Metadata> {
  const { surahId } = await params;
  const id = Number(surahId);
  if (!Number.isFinite(id) || id < 1 || id > TOTAL_SURAHS) {
    return { title: "Surah — QuranApp" };
  }
  try {
    const { surah } = await getSurahWithAyahs(id);
    return {
      title: `${surah.transliteration} (Surah ${surah.id}) — QuranApp`,
      description: `${surah.translation} — ${surah.totalVerses} verses.`,
    };
  } catch {
    return { title: "Surah — QuranApp" };
  }
}

export default async function SurahPage({
  params,
}: {
  params: Promise<{ surahId: string }>;
}) {
  const { surahId } = await params;
  const id = Number(surahId);
  if (!Number.isFinite(id) || id < 1 || id > TOTAL_SURAHS) notFound();

  let surah, ayahs;
  try {
    ({ surah, ayahs } = await getSurahWithAyahs(id));
  } catch (err) {
    if (err instanceof ProxyError && err.status === 404) notFound();
    throw err;
  }

  return (
    <div className="space-y-6">
      <SurahHeader surah={surah} />
      <div className="space-y-3">
        {ayahs.map((a) => (
          <AyahBlock key={a.id} ayah={a} surahId={surah.id} />
        ))}
      </div>
    </div>
  );
}
