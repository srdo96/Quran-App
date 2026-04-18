# Quran App — Backend

Node.js + Express + TypeScript API serving Quran surahs, ayahs, and translation search.

**Data source:** [risan/quran-json](https://github.com/risan/quran-json) (CC-BY-SA 4.0).
Data is vendored locally (`data/quran-json/`) via a fetch script.

## Setup

```bash
npm install
npm run fetch-data   # downloads chapters/{1..114}.json + index.json
npm run dev          # http://localhost:4000
```

Production build:

```bash
npm run build
npm start
```

## Env

Copy `.env.example` to `.env` and adjust:

- `PORT` — API port (default `4000`)
- `CORS_ORIGIN` — allowed origin (default `http://localhost:3000`). Comma-separate multiple or use `*`.

## Endpoints

| Method | Path | Description |
|-|-|-|
| GET | `/health` | Liveness |
| GET | `/surahs` | List of 114 surahs (summary) |
| GET | `/surahs/:id` | Full surah (metadata + verses) |
| GET | `/surahs/:id/ayahs` | Surah metadata + ayahs only |
| GET | `/search?q=...&limit=50` | Full-text translation search |

## Attribution

Arabic text, transliteration, and English (Saheeh International) translation come from
[risan/quran-json](https://github.com/risan/quran-json), licensed CC-BY-SA 4.0.
Keep attribution visible in any deployed UI.
