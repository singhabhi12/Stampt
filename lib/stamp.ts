export const T = {
  base:        "#F7F2E9",
  baseDeep:    "#EDE5D0",
  baseStamp:   "#F0EAD6",
  ink:         "#1C1810",
  inkMuted:    "#4A4236",
  inkFaint:    "#8C7E6E",
  border:      "#C8BEA8",
  borderFaint: "#E0D8C8",
  dark:        "#18150F",
} as const;

export interface InkFamily {
  id: string;
  label: string;
  short: string;
  color: string;
  shadow: string;
  filter: string;
}

export const INK_FAMILIES: InkFamily[] = [
  { id: "terra",  label: "Terracotta", short: "Terra.", color: "#B5481E", shadow: "rgba(181,72,30,0.52)", filter: "grayscale(1) sepia(1) contrast(1.25) hue-rotate(341deg) saturate(3.0) brightness(0.86)" },
  { id: "forest", label: "Forest",     short: "Forest", color: "#1B4332", shadow: "rgba(27,67,50,0.52)",  filter: "grayscale(1) sepia(1) contrast(1.25) hue-rotate(115deg) saturate(2.6) brightness(0.60)" },
  { id: "indigo", label: "Indigo",     short: "Indigo", color: "#1C2B4A", shadow: "rgba(28,43,74,0.52)",  filter: "grayscale(1) sepia(1) contrast(1.25) hue-rotate(184deg) saturate(3.8) brightness(0.50)" },
  { id: "sepia",  label: "Sepia",      short: "Sepia",  color: "#5C4530", shadow: "rgba(92,69,48,0.52)",  filter: "grayscale(1) sepia(1) contrast(1.20) hue-rotate(353deg) saturate(0.85) brightness(0.70)" },
];

export const inkById = (id: string): InkFamily =>
  INK_FAMILIES.find((f) => f.id === id) || INK_FAMILIES[0];

export interface ThemePack {
  id: string;
  name: string;
  series: string;
  country: string;
  desc: string;
  released: string;
}

export const THEME_PACKS: ThemePack[] = [
  {
    id: "japanese",
    name: "Japanese Imperial Archive",
    series: "Imperial Series",
    country: "NIPPON",
    desc: "Meiji-era postal aesthetic · Imperial mon borders · Aged rice paper",
    released: "I · 2026",
  },
  {
    id: "passport",
    name: "Explorer's Passport",
    series: "Atlas Series",
    country: "TERRAE INC.",
    desc: "Colonial cartography · Nautical borders · Voyage journal",
    released: "III · 2026",
  },
];

export const themeById = (id: string): ThemePack | null =>
  THEME_PACKS.find((t) => t.id === id) || null;

export function perfMask(r: number, gap: number): string {
  return [
    `radial-gradient(circle at 50% 0,   transparent calc(${r}px - 0.5px), #000 ${r}px) calc(${gap}px / 2) 0    / ${gap}px ${r * 2}px repeat-x`,
    `radial-gradient(circle at 50% 100%,transparent calc(${r}px - 0.5px), #000 ${r}px) calc(${gap}px / 2) 100% / ${gap}px ${r * 2}px repeat-x`,
    `radial-gradient(circle at 0   50%, transparent calc(${r}px - 0.5px), #000 ${r}px) 0    calc(${gap}px / 2) / ${r * 2}px ${gap}px repeat-y`,
    `radial-gradient(circle at 100% 50%,transparent calc(${r}px - 0.5px), #000 ${r}px) 100% calc(${gap}px / 2) / ${r * 2}px ${gap}px repeat-y`,
    `linear-gradient(#000,#000) ${r}px ${r}px / calc(100% - ${r * 2}px) calc(100% - ${r * 2}px) no-repeat`,
  ].join(", ");
}

export const STAMP = (() => {
  const W = 208, PR = 6, PG = 16, IP = 11;
  const CW = W - PR * 2 - IP * 2;
  const PH = Math.round(CW * 1.2);
  const HH = 20, HG = 5, FG = 7, FH = 52;
  const H = PR * 2 + IP * 2 + HH + HG + PH + FG + FH;
  const PHY = PR + IP + HH + HG;
  return { W, PR, PG, IP, CW, PH, HH, HG, FG, FH, H, PHY };
})();

export const THUMB = {
  SM: { w: 108, pr: 3.5, pg: 12, ip: 8,  cw: 85,  ph: 100, hh: 11, hg: 3, fh: 32, fg: 5, h: 174 },
  LG: { w: 144, pr: 5,   pg: 15, ip: 10, cw: 114, ph: 135, hh: 14, hg: 5, fh: 43, fg: 6, h: 233 },
} as const;

export interface Hatch {
  a1: number;
  a2: number | null;
  d: number;
}

export const HATCHES: Hatch[] = [
  { a1: 45,  a2: -45,  d: 8  },
  { a1: 90,  a2: null, d: 9  },
  { a1: 30,  a2: null, d: 7  },
  { a1: 0,   a2: null, d: 12 },
  { a1: 60,  a2: -60,  d: 10 },
  { a1: -40, a2: null, d: 8  },
  { a1: 15,  a2: 105,  d: 9  },
];

export const hatchFor = (seed: number): Hatch =>
  HATCHES[((seed % HATCHES.length) + HATCHES.length) % HATCHES.length];

const ROMAN = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X", "XI", "XII"];
export function archivalDate(year: number, month?: number): string {
  if (month == null) return String(year);
  return `${ROMAN[month - 1]} · ${year}`;
}
