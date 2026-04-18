# Quran App — Frontend

Next.js 15 (App Router) + Tailwind CSS v4 + shadcn/ui + TypeScript.

## Stack

- Next.js 15 + React 19
- Tailwind CSS v4 (CSS-first, no config file)
- shadcn/ui components (new-york style) on top of Radix UI primitives
- `lucide-react` icons
- `zod` env validation
- ESLint flat config, npm

## Setup

```bash
npm install
cp .env.example .env.local   # optional: override NEXT_PUBLIC_API_URL
npm run dev                  # http://localhost:3000
```

All Quran data — including the 114 statically-generated surah pages — is fetched from the backend API at build time and runtime. No local dataset is vendored in the frontend.

## Project structure

```
frontend/
├─ components.json               # shadcn/ui config
├─ eslint.config.mjs             # ESLint flat config
├─ next.config.ts                # Next.js config (TS)
├─ postcss.config.mjs            # Tailwind v4 postcss plugin
├─ package.json
├─ tsconfig.json
├─ public/
└─ src/
   ├─ actions/                   # server actions
   │  └─ search.ts
   ├─ app/
   │  ├─ globals.css             # Tailwind v4 + theme tokens
   │  ├─ layout.tsx              # root: fonts + SettingsProvider
   │  ├─ loading.tsx
   │  ├─ icon.svg                # favicon (auto-registered by App Router)
   │  ├─ apple-icon.svg
   │  ├─ (commonLayout)/         # public reader
   │  │  ├─ layout.tsx
   │  │  ├─ loading.tsx
   │  │  ├─ page.tsx             # surah list (SSG)
   │  │  ├─ search/page.tsx
   │  │  └─ surah/[surahId]/page.tsx
   │  └─ (sidebarLayout)/        # dedicated settings page
   │     ├─ layout.tsx
   │     └─ settings/page.tsx
   ├─ components/
   │  ├─ ui/                     # shadcn: button, card, input, label, separator, sheet, skeleton, slider, toggle, toggle-group
   │  ├─ layout/                 # navbar, footer, settings-sidebar
   │  └─ quran/                  # surah-card, surah-header, ayah-block, search-view
   ├─ constants/
   ├─ env.ts                     # zod-validated env
   ├─ hooks/
   │  ├─ use-settings.tsx
   │  └─ use-debounced-value.ts
   ├─ lib/
   │  ├─ utils.ts                # cn()
   │  └─ settings-storage.ts
   ├─ proxy.ts                   # fetch wrapper w/ base URL + errors
   ├─ routes/
   ├─ services/
   │  ├─ surah.ts                # API surah endpoints
   │  └─ search.ts               # API search endpoint
   └─ types/
```

## Pages

| Route              | Group         | Rendering                   | Description              |
| ------------------ | ------------- | --------------------------- | ------------------------ |
| `/`                | commonLayout  | SSG                         | Surah list (114)         |
| `/surah/[surahId]` | commonLayout  | SSG (generateStaticParams)  | Surah verses (114 HTMLs) |
| `/search`          | commonLayout  | static shell + client fetch | Translation search       |
| `/settings`        | sidebarLayout | client                      | Standalone settings page |

All pages except `/search` are fully pre-rendered to HTML at build time (`dynamic = "force-static"`, `dynamicParams = false`, `revalidate = false`). The build fetches every surah from the API once and writes `118` HTML files into `.next/server/app/`.

## Settings

Persisted to `localStorage` under `quran-app.settings.v1`:

- `arabicFont`: `amiri` | `scheherazade` | `noto`
- `arabicFontSize`: 18–56 px
- `translationFontSize`: 12–28 px

Accessible both from the slide-over `Sheet` (triggered by the navbar settings button on any reader page) and from the dedicated `/settings` page. Both write to the same `SettingsProvider` context and the same `localStorage` key.

## Env

| Var                   | Default                                      | Notes                                                                                                              |
| --------------------- | -------------------------------------------- | ------------------------------------------------------------------------------------------------------------------ |
| `NEXT_PUBLIC_API_URL` | `https://quran-app-backend-kappa.vercel.app` | Backend base URL. Override via `.env.local` (e.g. `http://localhost:4000`) if you're running the backend yourself. |

## Scripts

| Script              | Purpose                        |
| ------------------- | ------------------------------ |
| `npm run dev`       | Next dev server on :3000       |
| `npm run build`     | Production build + SSG         |
| `npm run start`     | Serve the production build     |
| `npm run lint`      | ESLint                         |
| `npm run typecheck` | `tsc --noEmit`                 |
