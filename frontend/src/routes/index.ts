export const routes = {
  home: "/",
  search: "/search",
  surah: (id: number | string) => `/surah/${id}`,
  ayah: (surahId: number | string, ayahId: number | string) =>
    `/surah/${surahId}#ayah-${ayahId}`,
  settings: "/settings",
} as const;
