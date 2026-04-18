#!/usr/bin/env node
/**
 * Downloads the quran-json dataset (risan/quran-json, CC-BY-SA 4.0) into
 * backend/data/quran-json so the API can serve it offline.
 *
 * Upstream: https://github.com/risan/quran-json
 * License:  https://github.com/risan/quran-json/blob/master/LICENSE.txt
 *
 * Files fetched:
 *   dist/chapters/en/index.json            -> data/quran-json/index.json
 *   dist/chapters/en/{1..114}.json         -> data/quran-json/chapters/{n}.json
 */
import { mkdir, writeFile, access } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const VERSION = "3.1.2";
const BASE = `https://cdn.jsdelivr.net/npm/quran-json@${VERSION}/dist`;

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);
const DATA_DIR = join(__dirname, "..", "data", "quran-json");
const CHAPTERS_DIR = join(DATA_DIR, "chapters");

const CONCURRENCY = 8;

async function exists(path) {
  try {
    await access(path);
    return true;
  } catch {
    return false;
  }
}

async function fetchJson(url) {
  const res = await fetch(url);
  if (!res.ok) throw new Error(`GET ${url} failed: ${res.status}`);
  return await res.json();
}

async function downloadOne(n, force) {
  const outPath = join(CHAPTERS_DIR, `${n}.json`);
  if (!force && (await exists(outPath))) return { n, skipped: true };
  const data = await fetchJson(`${BASE}/chapters/en/${n}.json`);
  await writeFile(outPath, JSON.stringify(data));
  return { n, skipped: false };
}

async function runPool(items, worker, concurrency) {
  const results = [];
  let i = 0;
  const runners = Array.from({ length: concurrency }, async () => {
    while (i < items.length) {
      const idx = i++;
      results[idx] = await worker(items[idx]);
    }
  });
  await Promise.all(runners);
  return results;
}

async function main() {
  const force = process.argv.includes("--force");
  await mkdir(CHAPTERS_DIR, { recursive: true });

  console.log(`Fetching quran-json@${VERSION} from jsDelivr...`);

  const index = await fetchJson(`${BASE}/chapters/en/index.json`);
  await writeFile(
    join(DATA_DIR, "index.json"),
    JSON.stringify(index, null, 2),
  );
  console.log(`  index.json (${index.length} chapters)`);

  const chapters = Array.from({ length: 114 }, (_, i) => i + 1);
  let done = 0;
  await runPool(
    chapters,
    async (n) => {
      const r = await downloadOne(n, force);
      done += 1;
      if (done % 10 === 0 || done === chapters.length) {
        process.stdout.write(`  chapters: ${done}/${chapters.length}\r`);
      }
      return r;
    },
    CONCURRENCY,
  );
  process.stdout.write("\n");

  const manifest = {
    source: "risan/quran-json",
    version: VERSION,
    license: "CC-BY-SA-4.0",
    upstream: "https://github.com/risan/quran-json",
    fetchedAt: new Date().toISOString(),
  };
  await writeFile(
    join(DATA_DIR, "manifest.json"),
    JSON.stringify(manifest, null, 2),
  );

  console.log("Done.");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
