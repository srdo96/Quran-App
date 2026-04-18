import { Router } from "express";
import { loadIndex, loadSurah } from "../services/quranRepository.js";

export const surahsRouter = Router();

surahsRouter.get("/", async (_req, res, next) => {
  try {
    const index = await loadIndex();
    res.json({ surahs: index });
  } catch (err) {
    next(err);
  }
});

surahsRouter.get("/:id", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const surah = await loadSurah(id);
    if (!surah) return res.status(404).json({ error: "Surah not found" });
    res.json({ surah });
  } catch (err) {
    next(err);
  }
});

surahsRouter.get("/:id/ayahs", async (req, res, next) => {
  try {
    const id = Number(req.params.id);
    const surah = await loadSurah(id);
    if (!surah) return res.status(404).json({ error: "Surah not found" });
    const { verses, ...meta } = surah;
    res.json({ surah: meta, ayahs: verses });
  } catch (err) {
    next(err);
  }
});
