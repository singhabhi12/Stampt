import OpenAI, { toFile } from "openai";

const INK_PROMPTS: Record<string, { colorDesc: string; hexTargets: string }> = {
  terra: {
    colorDesc: "burnt orange, terracotta, vintage red-orange, faded vermilion",
    hexTargets: "#B5481E, #C1561D, #A8431F, #9A3324",
  },
  forest: {
    colorDesc: "deep forest green, vintage stamp green, botanical ink green",
    hexTargets: "#1B4332, #2D6A4F, #386641, #2E7D32, #355E3B",
  },
  indigo: {
    colorDesc: "slate navy, prussian blue, deep ink indigo",
    hexTargets: "#1C2B4A, #1B3A5C, #24344D",
  },
  sepia: {
    colorDesc: "walnut brown, aged sepia, deep umber",
    hexTargets: "#5C4530, #6B4423, #4A3220",
  },
};

export interface StampLabels {
  subject: string;
  series: string;
  location?: string;
  year: string;
}

function buildCombinedPrompt(
  inkFamily: string,
  themeId: string,
  labels: StampLabels
): string {
  const ink = INK_PROMPTS[inkFamily] || INK_PROMPTS.terra;

  const engravingCore = `
Convert the uploaded photo into a 19th-century engraved illustration. Preserve
the ENTIRE composition of the original photo — every element, person, object,
and background detail must remain in place exactly as photographed. Do NOT
remove, rearrange, or selectively extract elements. The full scene should fill
the central image panel.

Render the entire image with intricate engraved linework, dense stippling, fine
cross-hatching, and the slightly imperfect texture of a hand-pulled relief print.
Keep the original framing, proportions, and spatial relationships intact.

Ink color: use a single tone exclusively from this family — ${ink.colorDesc}.
Target hex values: ${ink.hexTargets}.
Background paper: warm off-white / ivory with visible cotton fiber grain.
`.trim();

  if (themeId === "japanese") {
    return `
Create a complete vintage Japanese archival postage stamp from the uploaded photo.

IMPORTANT: Use the COMPLETE uploaded photo as the central illustration. Do NOT
crop, select, or remove any part of the scene. The entire photo must be visible.

ENGRAVING STYLE (for the central illustration):
${engravingCore}

STAMP FRAME AND LAYOUT:
- Japanese government screen-print aesthetic
- Thick black outer border with authentic perforated postage stamp edges
- The full engraved photo occupies a large vertical panel in the upper portion
- Below the illustration, set the title in bold serif: "${labels.subject || "Untitled"}"
- Small bilingual labels: "${labels.series || "Archive Series"}"
- Country and denomination: "NIPPON 50"
- Year mark: "${labels.year || "2026"}"${labels.location ? `\n- Location stamp: "${labels.location}"` : ""}
- A faint circular postmark motif in one corner

COLORS:
- Stamp background: ivory paper
- Illustration ink: chosen single color from the family above
- Frame accents: deep crimson red and black
- Perforated edges: clean, uniform holes around all four sides

STYLE: traditional Japanese poster, museum archive, collectible stamp, vintage
government print, clean and elegant, single-ink high-contrast illustration on
aged paper. Do NOT make this look digital or modern.
`.trim();
  }

  return `
Create a complete vintage explorer's passport postage stamp from the uploaded photo.

IMPORTANT: Use the COMPLETE uploaded photo as the central illustration. Do NOT
crop, select, or remove any part of the scene. The entire photo must be visible.

ENGRAVING STYLE (for the central illustration):
${engravingCore}

STAMP FRAME AND LAYOUT:
- Colonial cartography aesthetic with nautical borders
- Corner L-brackets at all four corners
- Authentic perforated postage stamp edges around all four sides
- The full engraved photo occupies a large vertical panel
- Below the illustration: "${labels.subject || "Untitled"}" in a bold serif title
- Small series line: "${labels.series || "Atlas Series"}"
- Corner stamp showing: "${labels.location || labels.year || "2026"}"
- Country: "TERRAE INC."
- Minimal markings, compass rose or cartographic grid motif

COLORS:
- Stamp background: warm ivory aged paper
- Illustration and frame ink: match the engraving color exactly (single ink)
- Perforated edges: clean, uniform holes around all four sides

STYLE: explorer's journal, cartographic survey, travel specimen, vintage
fieldwork documentation. Single-ink, high-contrast, no digital effects.
`.trim();
}

let _client: OpenAI | null = null;
function getClient(): OpenAI {
  if (!process.env.OPENAI_API_KEY) throw new Error("OPENAI_API_KEY is not set");
  if (!_client) _client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  return _client;
}

export async function generateStamp(
  imageBase64: string,
  inkFamily: string,
  themeId: string,
  labels: StampLabels
): Promise<string> {
  const openai = getClient();
  const prompt = buildCombinedPrompt(inkFamily, themeId, labels);
  const imageBuffer = Buffer.from(imageBase64, "base64");

  if (imageBuffer.length > 45 * 1024 * 1024) {
    throw new Error("Image too large. Please use a smaller photo.");
  }

  const file = await toFile(imageBuffer, "input.png", { type: "image/png" });

  const response = await openai.images.edit({
    model: "gpt-image-2",
    image: file,
    prompt,
    n: 1,
    size: "1024x1536",
  });

  const outputBase64 = response.data?.[0]?.b64_json;
  if (outputBase64) {
    return `data:image/png;base64,${outputBase64}`;
  }

  const url = response.data?.[0]?.url;
  if (url) {
    const imgResp = await fetch(url);
    const buf = Buffer.from(await imgResp.arrayBuffer());
    return `data:image/png;base64,${buf.toString("base64")}`;
  }

  throw new Error("No image returned from OpenAI");
}
