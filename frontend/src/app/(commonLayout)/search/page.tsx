import type { Metadata } from "next";
import { SearchView } from "@/components/quran/search-view";

export const dynamic = "force-static";

export const metadata: Metadata = {
  title: "Search — QuranApp",
  description: "Search Quran ayahs by translation text.",
};

export default function SearchPage() {
  return <SearchView />;
}
