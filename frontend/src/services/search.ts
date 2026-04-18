import { proxyJson } from "@/proxy";
import type { SearchResponse } from "@/types";

export async function searchAyahs(
  q: string,
  limit = 50,
): Promise<SearchResponse> {
  return await proxyJson<SearchResponse>("/search", {
    searchParams: { q, limit },
    cache: "no-store",
  });
}
