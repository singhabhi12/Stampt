# CLAUDE.md

Project context for Stampt, a mobile-first web app (with a desktop web variant) that turns personal photos into vintage illustrated postage stamps, organized into trip and theme collections. This file is the persistent reference for this project. Read it before starting any milestone below.

---

## Tech stack (locked)

- Next.js (App Router), TypeScript, Tailwind, shadcn/ui
- IndexedDB for storage in v1, no auth, no backend database
- Vercel Blob for generated image storage
- Deployed on Vercel
- Image generation: OpenAI GPT Image 2 (`gpt-image-2`), two sequential calls per stamp

---

## Design reference assets

Before starting any screen, export the actual mockups from the Claude Design session into:

```
/design-reference/mobile/   home.png  upload.png  picker.png  stage1.png  stage2.png  album.png  detail.png
/design-reference/desktop/  home.png  upload.png  picker.png  stage1.png  stage2.png  album.png  detail.png
```

When building a screen, reference its image directly ("match /design-reference/mobile/home.png") rather than relying on the text spec alone. The system below sets the rules and intent; the images are the source of truth for exact spacing and layout.

---

## Design system tokens

### Typography
TODO: paste the exact serif display + humanist sans pairing chosen in the design session. The brief asked for one serif for titles/stamp labels and one sans for UI body/controls.

### Color — ink families
One ink color per generated stamp, never mixed. Base UI uses a warm off-white background and near-black text ink.

| Family | Variants |
|---|---|
| Forest | `#1B4332`, `#2D6A4F`, `#386641`, `#2E7D32`, `#355E3B` |
| Terracotta | `#B5481E`, `#C1561D`, `#A8431F`, `#9A3324` |
| Indigo | `#1C2B4A`, `#1B3A5C`, `#24344D` |
| Sepia | `#5C4530`, `#6B4423`, `#4A3220` |

### Texture
Subtle paper grain/fiber texture on UI backgrounds only. Never applied on top of generated stamp images themselves, those stay clean.

### Spacing, radius, components
TODO: paste the exact spacing scale and component states (button, card, perforated-edge motif) from the design session's style tile. Regardless of exact numbers: less rounded than a typical 2026 app, generous whitespace, buttons that read as pressed or stamped rather than flat.

---

## Information architecture

Seven screens. Build the mobile version of each first, confirm it works, then apply the desktop delta. Don't build both variants of a screen in the same pass.

### 1. Home / Collections
- Purpose: entry point, list of the user's collections
- Mobile: vertical list of collection cards (featured stamp, title, stamp count), primary "new stamp" action, empty state for zero collections
- Desktop delta: persistent left sidebar holds the collection list and new-stamp action, main pane shows the selected collection's album directly

### 2. Capture/Upload
- Purpose: get a photo into the app
- Mobile: single `<input type="file" accept="image/*" capture="environment">`, opens native camera or gallery, followed by a 3:4 crop step
- Desktop delta: no camera entry point at all. Drag-and-drop zone plus a file picker button, same crop step after

### 3. Ink + Theme picker
- Purpose: choose ink family and theme pack before generating
- Mobile: stacked picker, ink swatches then theme pack cards
- Desktop delta: photo on one side, swatches and theme cards on the other, side by side

### 4. Stage 1 result (ink plate)
- Purpose: checkpoint after the first AI call, before the user spends a second call
- Mobile: large ink plate preview, retry / change-and-retry / confirm actions stacked below
- Desktop delta: image left, actions panel right

### 5. Stage 2 result (final stamp) + label form
- Purpose: final stamp with editable text labels, save to collection
- Mobile: stamp large at top, label form below, save action
- Desktop delta: stamp left, label form and save action right

### 6. Collection album view
- Purpose: passport-style grid of every stamp in one collection
- Mobile: grid sized for one-hand scrolling
- Desktop delta: denser multi-column grid, more stamps visible without scrolling

### 7. Stamp detail + share
- Purpose: single stamp, metadata, export
- Mobile: stamp large, metadata below, share/download action
- Desktop delta: stamp left, metadata and share action right

---

## Data model

```ts
type InkFamily = "forest" | "terracotta" | "indigo" | "sepia";

interface InkPlate {
  id: string;
  collectionId: string;
  sourceImageUrl: string;
  inkPlateImageUrl: string;
  inkFamily: InkFamily;
  createdAt: string;
}

interface StampLabels {
  subjectName: string;
  seriesLabel: string;
  nationCode: string;
  value: string;
  year: string;
  location?: string;
}

interface Stamp {
  id: string;
  collectionId: string;
  inkPlateId: string;
  themePackId: string;
  finalImageUrl: string;
  labels: StampLabels;
  location?: { lat: number; lng: number; placeName: string };
  createdAt: string;
}

interface Collection {
  id: string;
  title: string;
  coverStampId?: string;
  stamps: string[];
  createdAt: string;
}
```

---

## AI generation architecture

Two sequential calls to GPT Image 2 per stamp. Stage 1 is style-only (which ink family, generic engraving aesthetic). Stage 2 is theme-only (which country or era's stamp conventions). Keep them as separate, swappable functions, this is the extension point for adding more theme packs later without touching Stage 1.

```ts
// stage1-ink-plate.ts
const INK_VARIANTS: Record<InkFamily, string[]> = {
  forest: ["deep forest green (#1B4332)", "vintage stamp green (#2D6A4F)", "botanical green (#386641)", "archival emerald (#2E7D32)", "antique print green (#355E3B)"],
  terracotta: ["burnt orange (#B5481E)", "terracotta (#C1561D)", "vintage red-orange (#A8431F)", "faded vermilion (#9A3324)"],
  indigo: ["slate navy (#1C2B4A)", "prussian blue (#1B3A5C)", "ink indigo (#24344D)"],
  sepia: ["walnut (#5C4530)", "aged sepia (#6B4423)", "umber (#4A3220)"],
};

export function buildStage1Prompt(inkFamily: InkFamily): string {
  const variants = INK_VARIANTS[inkFamily].join(", ");
  return `
Reinterpret the uploaded photo as a 19th-century natural-history engraving plate,
the kind of hand-pulled illustration you'd find in a Victorian field guide or an
archival risograph print. The subject should fill most of the frame (roughly
70-90%), rendered as a single dominant form with strong, confident contours.

Build the linework from fine engraved contours, layered stippling and
cross-hatch shading, with the slightly imperfect texture of a hand-pulled
relief or screen print and visible ink spread at the edges. Keep the subject's
real shape and identity intact.

Ink color: pick one tone from this family and use it exclusively:
${variants}. Background is warm off-white textured paper with visible fiber
grain.

This stage is illustration only: no lettering, logos, captions, borders,
frames, glossy or photorealistic rendering, and no second color. All of that
gets added in the next stage. Keep this output to a clean, single-ink plate
with a plain background, tightly and dramatically cropped around the subject.
  `.trim();
}
```

```ts
// stage2-stamp-compositor.ts
export function buildStage2Prompt_JapaneseArchive(labels: StampLabels): string {
  return `
Using the provided ink-plate image as the centerpiece, compose it into a
collectible vintage Japanese archival postage stamp.

Frame it with a thick black outer border and authentic perforated edges, in
the style of a Japanese government screen print: high-contrast single-ink
illustration, a restrained two-tone palette, and the slightly distressed feel
of aged paper stock.

Layout: the ink-plate image sits in a large vertical panel at the top. Below
it, set the title in bold: "${labels.subjectName}". Include small bilingual
labels for "${labels.seriesLabel}" and "${labels.nationCode} ${labels.value}".
Add a small year mark ("${labels.year}")${labels.location ? ` and a small location stamp ("${labels.location}")` : ""}
in the corner, plus a circular postmark motif.

Background: ivory. Ink: deep crimson red. Accent: black.
  `.trim();
}

export function buildStage2Prompt_ExplorersPassport(labels: StampLabels): string {
  return `
Using the provided ink-plate image as the centerpiece, compose it into a
nation-neutral collectible postage stamp, the kind found in a personal travel
ledger rather than an official archive.

Thick outer border, authentic perforated edges, single-ink high-contrast
illustration on aged paper. Layout: large vertical image panel, with
"${labels.subjectName}" in a bold serif title beneath it, a small
"${labels.seriesLabel}" line, and a corner stamp showing
"${labels.location ?? labels.year}". Keep markings minimal.

Background: warm ivory. Ink: match the ink-plate color exactly.
  `.trim();
}
```

Add a new theme pack by writing a new `buildStage2Prompt_X` function with the same `StampLabels` interface, then registering it in the picker (milestone 4).

### API contract

`POST /api/generate`

Request:
```ts
{
  sourceImage: string;       // base64 or blob URL
  inkFamily: InkFamily;
  themePackId: string;
  labels: StampLabels;
}
```

Response (poll until status is "done"):
```ts
{
  status: "stage1_pending" | "stage1_done" | "stage2_pending" | "done" | "error";
  inkPlateImageUrl?: string;
  finalImageUrl?: string;
  error?: string;
}
```

Notes:
- Two sequential calls to `gpt-image-2`, total time can run up to ~2 minutes
- Wrap both calls in exponential backoff with jitter on retry
- Requires Organization Verification completed in the OpenAI console before any call succeeds
- Two-layer content moderation applies to both input and output images

---

## Environment

```
OPENAI_API_KEY=
BLOB_READ_WRITE_TOKEN=
```

Confirm before milestone 0: OpenAI Organization Verification is complete for this account.

---

## Build milestones

Work through these in order. Each one should run and be checked before moving to the next.

- **Milestone 0**: standalone Node script validating the two-stage pipeline end to end with a real personal photo. Confirms moderation passes and the Stage 1 to Stage 2 handoff works before any UI exists.
- **Milestone 1**: project scaffold, Tailwind tokens, data model, this file committed as the project's persistent context
- **Milestone 2**: Home / Collections (mobile)
- **Milestone 3**: Capture/Upload (mobile)
- **Milestone 4**: Ink + Theme picker (mobile)
- **Milestone 5**: `/api/generate` route, wired to the validated script from milestone 0
- **Milestone 6**: Stage 1 result screen (mobile), wired to the real API
- **Milestone 7**: Stage 2 result + label form (mobile), wired to the real API
- **Milestone 8**: Collection album view (mobile)
- **Milestone 9**: Stamp detail + share (mobile)
- **Milestone 10**: desktop deltas applied to all seven screens (sidebar nav, drag-and-drop upload, side-by-side layouts, denser album grid)
- **Milestone 11**: PWA manifest, service worker, deploy to Vercel

---

## Open items to resolve before or during the build

- Exact typography and spacing values from the design session (marked TODO above)
- Whether location data comes from photo EXIF, device geolocation at capture, or manual entry
- Whether Stage 1 and Stage 2 should ever auto-chain without the user confirming in between. Recommend keeping the confirm step, it's the cheapest way to avoid burning a Stage 2 call on a bad Stage 1 result
