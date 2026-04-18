import { Router } from "express";
import { search } from "../services/searchIndex.js";

export const searchRouter = Router();

searchRouter.get("/", (req, res) => {
  const q = String(req.query.q ?? "");
  const limitRaw = Number(req.query.limit ?? 50);
  const limit = Number.isFinite(limitRaw)
    ? Math.min(Math.max(1, Math.floor(limitRaw)), 200)
    : 50;

  if (!q.trim()) {
    return res.json({ query: q, results: [] });
  }
  const results = search(q, limit);
  res.json({ query: q, count: results.length, results });
});
