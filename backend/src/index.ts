import express, { type NextFunction, type Request, type Response } from "express";
import cors from "cors";
import { config } from "./config.js";
import { surahsRouter } from "./routes/surahs.js";
import { searchRouter } from "./routes/search.js";
import { buildSearchIndex } from "./services/searchIndex.js";

async function main() {
  const app = express();

  app.use(
    cors({
      origin: config.corsOrigin === "*" ? true : config.corsOrigin.split(","),
    }),
  );
  app.use(express.json());

  app.get("/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.use("/surahs", surahsRouter);
  app.use("/search", searchRouter);

  app.use((req, res) => {
    res.status(404).json({ error: "Not found", path: req.path });
  });

  app.use(
    (err: unknown, _req: Request, res: Response, _next: NextFunction) => {
      console.error(err);
      res.status(500).json({ error: "Internal server error" });
    },
  );

  console.log("Building search index...");
  const t0 = Date.now();
  await buildSearchIndex();
  console.log(`Search index built in ${Date.now() - t0}ms`);

  app.listen(config.port, () => {
    console.log(`API listening on http://localhost:${config.port}`);
    console.log(`CORS origin: ${config.corsOrigin}`);
  });
}

main().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
