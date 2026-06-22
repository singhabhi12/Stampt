# Stampt

Turn personal photos into vintage illustrated postage stamps, organized into trip and theme collections.

A mobile-first web app with a desktop variant. Upload a photo, choose an ink family and frame theme, and AI generates a collectible vintage stamp in a single call. Stamps are saved to named collections with full CRUD and user accounts.

## Tech Stack

- **Framework:** Next.js 16 (App Router, TypeScript)
- **Auth:** Clerk (magic link signup)
- **Database:** Neon PostgreSQL + Drizzle ORM
- **AI:** OpenAI GPT Image 2 (single-call stamp generation)
- **Deployment:** Vercel

## Getting Started

```bash
npm install
```

Create a `.env.local` with:

```
OPENAI_API_KEY=
DATABASE_URL=
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=
CLERK_SECRET_KEY=
NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
```

Run the database migration and start the dev server:

```bash
npx drizzle-kit generate
npx drizzle-kit migrate
npm run dev
```

## How It Works

1. **Sign up** via magic link (Clerk)
2. **Upload a photo** — camera or file picker, works on mobile and desktop
3. **Choose ink & frame** — pick from 4 ink families (Terracotta, Forest, Indigo, Sepia) and 2 theme packs (Japanese Imperial Archive, Explorer's Passport)
4. **Enter stamp details** — subject, series, location, year
5. **Generate** — one AI call produces an engraved illustration composed into a framed stamp with typography
6. **Save** to an existing collection or create a new one

## Architecture

```
app/
  (main)/                 Route group with AppShell layout (sidebar on desktop)
    page.tsx              Home — collections grid
    create/page.tsx       Multi-step creation flow (upload → configure → generate → save)
    collection/[id]/      Collection album + stamp detail pages
    stamps/               All stamps gallery
    profile/              User profile (Clerk)
  sign-in/, sign-up/      Clerk auth pages
  api/
    generate/             POST — single-call OpenAI stamp generation
    collections/          GET/POST — collection CRUD
    stamps/               POST — save stamp
lib/
  stamp.ts                Design system tokens, ink families, theme packs, geometry
  generate.ts             Combined prompt builder + OpenAI caller
  db/                     Drizzle schema, Neon connection, utilities
  api.ts                  Client-side fetch helpers
components/               Presentational components (BottomNav, Sidebar, Icons, etc.)
hooks/                    useIsDesktop
proxy.ts                  Clerk auth proxy
```

## Stamp Rendering

- **Perforated edges** — CSS `mask` of radial-gradient holes
- **Single-ink engraving** — CSS filter chain per ink family for previews; AI generates the real engraving
- **Theme frames** — Japanese Imperial (crimson + black, NIPPON marks) or Explorer's Passport (cartographic borders, compass motifs)

## Database Schema

Three tables: `users` (Clerk ID), `collections` (per-user, with cover stamp), `stamps` (ink, theme, labels, generated image). Managed with Drizzle ORM migrations.
