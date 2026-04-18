"use server";

import { searchAyahs } from "@/services/search";
import type { SearchHit } from "@/types";

export async function searchAction(
  formData: FormData,
): Promise<{ query: string; results: SearchHit[]; error?: string }> {
  const raw = formData.get("q");
  const q = typeof raw === "string" ? raw.trim() : "";
  if (!q) return { query: "", results: [] };

  try {
    const res = await searchAyahs(q, 50);
    return { query: q, results: res.results };
  } catch (err) {
    return {
      query: q,
      results: [],
      error: err instanceof Error ? err.message : "Search failed",
    };
  }
}
