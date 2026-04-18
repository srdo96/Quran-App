import { SurahCard } from "@/components/quran/surah-card";
import { routes } from "@/routes";
import { getSurahs } from "@/services/surah";
import Link from "next/link";

export const dynamic = "force-static";
export const revalidate = false;

export default async function HomePage() {
    const surahs = await getSurahs();

    return (
        <div className="space-y-8">
            <section className="rounded-2xl bg-gradient-to-br from-primary to-primary/80 p-6 text-primary-foreground shadow-md sm:p-10">
                <p className="text-xs uppercase tracking-wider opacity-80">
                    The Noble Quran
                </p>
                <h1 className="mt-2 text-3xl font-semibold sm:text-4xl">
                    Read, reflect, and search
                </h1>
                <p className="mt-3 max-w-2xl text-sm opacity-90 sm:text-base">
                    All 114 surahs with Arabic text and English translation.
                    Adjust Arabic and translation fonts to your liking — your
                    preferences are saved in this browser.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                    <Link
                        href={routes.search}
                        className="inline-flex h-10 items-center rounded-md bg-background px-6 text-sm font-medium text-foreground shadow-sm transition hover:bg-background/90"
                    >
                        Search translations
                    </Link>
                    <Link
                        href="#surahs"
                        className="inline-flex h-10 items-center rounded-md border border-white/30 bg-white/10 px-6 text-sm font-medium text-primary-foreground transition hover:bg-white/20"
                    >
                        Browse surahs
                    </Link>
                </div>
            </section>

            <section id="surahs" className="space-y-3">
                <div className="flex items-baseline justify-between">
                    <h2 className="text-lg font-semibold">All Surahs</h2>
                    <span className="text-xs text-muted-foreground">
                        {surahs.length} chapters
                    </span>
                </div>
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {surahs.map((s) => (
                        <SurahCard key={s.id} surah={s} />
                    ))}
                </div>
            </section>
        </div>
    );
}
