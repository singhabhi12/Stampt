/* ─── Seed data ───────────────────────────────────────────────────────────
   Sample collections + stamps so the app feels lived-in on first launch.
   Stamp illustrations render as CSS engraving (no photo required); a stamp
   created through the capture flow can additionally carry a real `photoUrl`.
   ───────────────────────────────────────────────────────────────────────── */

let _id = 100;
export const nextId = () => ++_id;

const stamp = (s) => ({
  themeId: 'japanese',
  inkId: 'forest',
  year: '2025',
  photoUrl: null,
  ...s,
});

export const SEED_COLLECTIONS = [
  {
    id: 1,
    title: 'Kyoto, November',
    inkId: 'forest',
    themeId: 'japanese',
    series: 'Japan Collection',
    date: 'XI · 2025',
    coverStampId: 1,
    stamps: [
      stamp({ id: 1, subject: 'Kinkaku-ji',    location: 'Kyoto',      denom: '50', serial: '001' }),
      stamp({ id: 2, subject: 'Bamboo Grove',  location: 'Arashiyama', denom: '35', serial: '002' }),
      stamp({ id: 3, subject: 'Autumn Maple',  location: 'Eikan-do',   denom: '28', serial: '003' }),
      stamp({ id: 4, subject: 'Stone Lantern', location: 'Fushimi',    denom: '22', serial: '004' }),
      stamp({ id: 5, subject: 'Rain & Moss',   location: 'Ohara',      denom: '18', serial: '005' }),
      stamp({ id: 6, subject: 'Pagoda, Dusk',  location: 'Tofuku-ji',  denom: '44', serial: '006' }),
      stamp({ id: 7, subject: 'Mountain Mist', location: 'Kurama',     denom: '30', serial: '007' }),
    ],
  },
  {
    id: 2,
    title: 'Botanical Archive',
    inkId: 'terra',
    themeId: 'passport',
    series: 'Botanical · 01',
    date: '2025',
    coverStampId: 11,
    stamps: [
      stamp({ id: 11, subject: 'Fern Spiral',   location: 'Greenhouse', denom: '28', serial: '001', inkId: 'terra', themeId: 'passport', year: '2025' }),
      stamp({ id: 12, subject: 'Monstera',      location: 'Conservatory', denom: '24', serial: '002', inkId: 'terra', themeId: 'passport', year: '2025' }),
      stamp({ id: 13, subject: 'Wild Foxglove', location: 'Meadow',     denom: '16', serial: '003', inkId: 'terra', themeId: 'passport', year: '2025' }),
      stamp({ id: 14, subject: 'Seed Pods',     location: 'Archive',    denom: '12', serial: '004', inkId: 'terra', themeId: 'passport', year: '2025' }),
    ],
  },
  {
    id: 3,
    title: 'Amalfi Coast',
    inkId: 'indigo',
    themeId: 'passport',
    series: 'Coastal Series',
    date: 'V · 2026',
    coverStampId: 21,
    stamps: [
      stamp({ id: 21, subject: 'Cliff Harbour', location: 'Positano', denom: '35', serial: '001', inkId: 'indigo', themeId: 'passport', year: '2026' }),
      stamp({ id: 22, subject: 'Lemon Terrace', location: 'Ravello',  denom: '22', serial: '002', inkId: 'indigo', themeId: 'passport', year: '2026' }),
      stamp({ id: 23, subject: 'Blue Grotto',   location: 'Capri',    denom: '40', serial: '003', inkId: 'indigo', themeId: 'passport', year: '2026' }),
    ],
  },
  {
    id: 4,
    title: 'São Paulo',
    inkId: 'sepia',
    themeId: 'japanese',
    series: 'Portraits · 08',
    date: '2026',
    coverStampId: 31,
    stamps: [
      stamp({ id: 31, subject: 'Mercado',      location: 'Centro',    denom: '12', serial: '001', inkId: 'sepia', themeId: 'japanese', year: '2026' }),
      stamp({ id: 32, subject: 'Beco do Batman', location: 'Vila Madalena', denom: '18', serial: '002', inkId: 'sepia', themeId: 'japanese', year: '2026' }),
    ],
  },
];
