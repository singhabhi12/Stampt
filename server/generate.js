import OpenAI, { toFile } from 'openai';
import { Buffer } from 'node:buffer';

let _client = null;
function getClient() {
  const key = process.env.OPENAI_API_KEY;
  if (!key) throw new Error('OPENAI_API_KEY is not set');
  if (!_client) _client = new OpenAI({ apiKey: key });
  return _client;
}

/* ─── Stage 1 prompts (per ink family) ────────────────────────────── */

const STAGE1_BASE = `Transform the uploaded image into a large-scale vintage natural-history engraving and risograph print.
The main subject should dominate the composition, filling most of the frame with a bold, striking presence. Preserve the subject's shape and identity while reinterpreting it as a highly detailed hand-printed illustration.

Render using:
intricate engraved linework, dense stippling, fine cross-hatching, antique etching textures, vintage scientific illustration detail, relief-print and letterpress aesthetics, subtle screen-print imperfections, realistic ink spread and texture.

Background: warm off-white textured paper with visible cotton fibers, subtle paper grain, archival print feel.

Composition: large subject, minimal negative space, museum-quality art print, centered or artistically cropped, visually bold and collectible.

Do NOT include: text, typography, letters, logos, captions, borders, frames, graphic design elements, modern digital effects, photorealistic shading, glossy surfaces, multiple colors.

Subject fills 70-90% of the canvas, highly detailed engraved contours, dense stippling and hatch marks, clean background, dramatic close-up crop, natural-history illustration aesthetic, screen-printed poster quality, no text whatsoever.`;

const INK_PROMPTS = {
  terra: {
    colorDesc: 'single ink color only — burnt orange, terracotta, vintage red-orange, faded vermilion',
    plateDesc: 'single burnt-orange ink plate',
    hexTargets: 'burnt orange (#B5481E), terracotta (#C1561D), vintage red-orange (#A8431F), faded vermilion (#9A3324)',
  },
  forest: {
    colorDesc: 'single ink color only — deep forest green, vintage stamp green, botanical ink green, archival emerald green, antique ledger-print green',
    plateDesc: 'single deep-green ink plate',
    hexTargets: 'deep forest green (#1B4332), vintage stamp green (#2D6A4F), botanical green (#386641), archival emerald (#2E7D32), antique print green (#355E3B)',
  },
  indigo: {
    colorDesc: 'single ink color only — slate navy, prussian blue, deep ink indigo, archival navy blue',
    plateDesc: 'single deep-indigo ink plate',
    hexTargets: 'slate navy (#1C2B4A), prussian blue (#1B3A5C), ink indigo (#24344D)',
  },
  sepia: {
    colorDesc: 'single ink color only — walnut brown, aged sepia, deep umber, archival brown',
    plateDesc: 'single sepia ink plate',
    hexTargets: 'walnut (#5C4530), aged sepia (#6B4423), umber (#4A3220)',
  },
};

export function buildStage1Prompt(inkFamily) {
  const ink = INK_PROMPTS[inkFamily] || INK_PROMPTS.terra;
  return `${STAGE1_BASE}

Color palette: ${ink.colorDesc}.
Ink color target: ${ink.hexTargets}.

The final result should resemble an antique scientific engraving printed with a ${ink.plateDesc} on textured paper, featuring exceptionally clear detail, strong contrast, and premium printmaking quality.

Style references: vintage natural history plates, Victorian engraving, risograph printing, relief printmaking, etching, woodcut, museum archival prints.`;
}

/* ─── Stage 2 prompts (per theme pack) ────────────────────────────── */

export function buildStage2Prompt(themeId, labels) {
  if (themeId === 'passport') return buildExplorerPassportPrompt(labels);
  return buildJapaneseArchivePrompt(labels);
}

function buildJapaneseArchivePrompt(labels) {
  return `Create a vintage Japanese archival postage stamp using the provided ink-print image of ${labels.subject || 'the subject'}.

Design Style:
- Japanese screen print
- Risograph texture
- High contrast ink illustration
- Thick black border
- Authentic perforated postage stamp edges
- Minimalist 2-color design
- Distressed paper texture

Layout:
- Large vertical image panel
- Bold title underneath
- Small Japanese and English typography
- Coordinates and year in small text
- Official stamp markings

Typography:
${labels.subject || 'UNTITLED'}
${labels.series || 'ARCHIVE SERIES 08'}
NIPPON ${labels.value || '50'}
${labels.year || '2025'}${labels.location ? `\n${labels.location}` : ''}

Colors:
Background: Ivory
Ink: Deep Crimson Red
Accent: Black

Mood: Traditional Japanese poster, museum archive, collectible stamp, vintage government print, clean and elegant.

Keywords: postage stamp, japanese print, risograph, screenprint, archival design, vintage typography, collector edition, high contrast, perforated edges`;
}

function buildExplorerPassportPrompt(labels) {
  return `Using the provided ink-plate image as the centerpiece, compose it into a nation-neutral collectible postage stamp, the kind found in a personal travel ledger rather than an official archive.

Design Style:
- Colonial cartography aesthetic
- Nautical borders and corner L-brackets
- Single-ink high-contrast illustration on aged paper
- Authentic perforated postage stamp edges
- Compass rose or cartographic grid motif

Layout:
- Large vertical image panel
- "${labels.subject || 'Untitled'}" in a bold serif title beneath it
- Small "${labels.series || 'Atlas Series'}" line
- Corner stamp showing "${labels.location || labels.year || '2026'}"
- Minimal markings

Typography:
${labels.subject || 'UNTITLED'}
${labels.series || 'ATLAS SERIES'}
TERRAE INC.
${labels.year || '2026'}${labels.location ? `\n${labels.location}` : ''}

Colors:
Background: warm ivory
Ink: match the ink-plate color exactly

Mood: Explorer's journal, cartographic survey, travel specimen, vintage fieldwork documentation.

Keywords: postage stamp, explorer, cartography, vintage, travel journal, perforated edges, collectible, archival`;
}

/* ─── Generate ────────────────────────────────────────────────────── */

export async function generateImage(stage, imageBase64, params) {
  const openai = getClient();

  const prompt = stage === 1
    ? buildStage1Prompt(params.inkFamily || 'terra')
    : buildStage2Prompt(params.themeId || 'japanese', params.labels || {});

  const imageBuffer = Buffer.from(imageBase64, 'base64');
  const sizeMB = (imageBuffer.length / 1024 / 1024).toFixed(1);
  console.log(`[stampt] Stage ${stage} input: ${sizeMB} MB`);

  if (imageBuffer.length > 45 * 1024 * 1024) {
    throw new Error(`Image too large (${sizeMB} MB). Please use a smaller photo.`);
  }

  const file = await toFile(imageBuffer, 'input.png', { type: 'image/png' });

  const response = await openai.images.edit({
    model: 'gpt-image-2',
    image: file,
    prompt,
    n: 1,
    size: '1024x1536',
  });

  const outputBase64 = response.data[0].b64_json;
  if (outputBase64) {
    return `data:image/png;base64,${outputBase64}`;
  }

  const url = response.data[0].url;
  if (url) {
    const imgResp = await fetch(url);
    const buf = Buffer.from(await imgResp.arrayBuffer());
    return `data:image/png;base64,${buf.toString('base64')}`;
  }

  throw new Error('No image returned from OpenAI');
}
