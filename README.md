# Quran App

A two-service Quran reader:

- **`backend/`** — Node.js + Express + TypeScript API serving surahs, ayahs, and full-text translation search.
- **`frontend/`** — Next.js 15 (App Router, SSG) + Tailwind CSS v4 + shadcn/ui, with a responsive UI and persistent settings.

---

## Features

- All **114 surahs** listed with Arabic + English names (SSG).
- Surah detail pages (`/surah/[id]`) with Arabic text and English translation — **all 114 pre-rendered to HTML at build time.**
- **Search** ayahs by English translation (tokenized in-memory search on the backend).
- **Settings** (slide-over sheet on reader pages, dedicated `/settings` page):
    - Arabic font: Amiri, Scheherazade New, Noto Naskh Arabic (via `next/font/google`).
    - Arabic font size slider (18–56 px).
    - Translation font size slider (12–28 px).
    - Persisted in `localStorage` (`quran-app.settings.v1`).
- Responsive layout, Radix-powered accessible dialog for settings.

## Data source

[risan/quran-json](https://github.com/risan/quran-json) (CC-BY-SA 4.0). Arabic text, transliteration, and English Saheeh International translation. The backend vendors the dataset locally (`backend/data/quran-json/`) via `npm run fetch-data`; the frontend has no local dataset and talks to the backend API.

---

## Quick start

### Option A — Use the deployed backend (no local backend needed)

```bash
cd frontend
npm install
npm run dev                 # http://localhost:3000
```

By default the frontend calls `https://quran-app-backend-kappa.vercel.app`. Override with `NEXT_PUBLIC_API_URL` in `frontend/.env.local` if needed.

### Option B — Run both services locally

```bash
# terminal 1
cd backend
npm install
npm run fetch-data          # downloads data/quran-json (114 chapters + index)
npm run dev                 # http://localhost:4000

# terminal 2
cd frontend
npm install
echo 'NEXT_PUBLIC_API_URL=http://localhost:4000' > .env.local
npm run dev                 # http://localhost:3000
```

### Production build (SSG)

The frontend calls the API at build time to pre-render all 114 surah pages, so the API you point at **must be reachable** during `next build`.

```bash
# using the deployed backend (default):
cd frontend && npm run build && npm start

# or with a local backend:
cd backend  && npm run build && npm start          # terminal 1
cd frontend && NEXT_PUBLIC_API_URL=http://localhost:4000 npm run build && npm start  # terminal 2
```

---

## API (backend)

| Method | Path                     | Notes                     |
| ------ | ------------------------ | ------------------------- |
| GET    | `/health`                | Liveness                  |
| GET    | `/surahs`                | List 114 surahs (summary) |
| GET    | `/surahs/:id`            | One surah (with verses)   |
| GET    | `/surahs/:id/ayahs`      | Surah meta + ayahs        |
| GET    | `/search?q=...&limit=50` | Translation search        |

## Project structure

```
quranApp/
├── backend/
│   ├── data/quran-json/                    # vendored (via fetch-data, git-ignored)
│   ├── scripts/fetch-quran-data.mjs
│   └── src/
│       ├── config.ts
│       ├── index.ts
│       ├── routes/   (surahs.ts, search.ts)
│       ├── services/ (quranRepository.ts, searchIndex.ts)
│       └── types/quran.ts
└── frontend/
    ├── components.json                     # shadcn/ui config
    ├── next.config.ts
    ├── src/
    │   ├── app/
    │   │   ├── layout.tsx                  # root: fonts + SettingsProvider
    │   │   ├── globals.css
    │   │   ├── (commonLayout)/             # public reader
    │   │   │   ├── layout.tsx
    │   │   │   ├── page.tsx                # surah list (SSG)
    │   │   │   ├── search/page.tsx
    │   │   │   └── surah/[surahId]/page.tsx
    │   │   └── (sidebarLayout)/            # dedicated settings page
    │   │       ├── layout.tsx
    │   │       └── settings/page.tsx
    │   ├── actions/search.ts               # server actions
    │   ├── components/
    │   │   ├── ui/
    │   │   ├── layout/ (navbar, footer, settings-sidebar)
    │   │   └── quran/  (surah-card, surah-header, ayah-block, search-view)
    │   ├── constants/
    │   ├── env.ts
    │   ├── hooks/ (use-settings, use-debounced-value)
    │   ├── lib/ (utils, settings-storage)
    │   ├── proxy.ts                        # HTTP client wrapper
    │   ├── routes/                         # typed URL builders
    │   ├── services/ (surah.ts, search.ts)
    │   └── types/
```

## Attribution

Arabic text, transliteration, and English (Saheeh International) translation are from [risan/quran-json](https://github.com/risan/quran-json), released under **CC-BY-SA 4.0**. Keep this attribution visible in any deployed UI (already shown in the app footer).
