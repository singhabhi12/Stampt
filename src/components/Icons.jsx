/* ─── Icon set ─────────────────────────────────────────────────────────────
   Thin, consistent line icons (Phosphor-adjacent weight) per the brand
   guideline. Colour is inherited via `currentColor` unless overridden.
   ───────────────────────────────────────────────────────────────────────── */

export const IconHome = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M3 9l9-7 9 7v11a2 2 0 01-2 2H5a2 2 0 01-2-2z" />
    <polyline points="9,22 9,12 15,12 15,22" />
  </svg>
);

export const IconGrid = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="3" y="3" width="7" height="7" rx="1" /><rect x="14" y="3" width="7" height="7" rx="1" />
    <rect x="3" y="14" width="7" height="7" rx="1" /><rect x="14" y="14" width="7" height="7" rx="1" />
  </svg>
);

export const IconUser = (p) => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" {...p}>
    <path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

export const IconPlus = ({ size = 24, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" {...p}>
    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
  </svg>
);

export const IconBack = (p) => (
  <svg width="10" height="17" viewBox="0 0 10 17" fill="none" {...p}>
    <path d="M8.5 1.5L2 8.5l6.5 7" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
  </svg>
);

export const IconX = (p) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" {...p}>
    <line x1="18" y1="6" x2="6" y2="18" /><line x1="6" y1="6" x2="18" y2="18" />
  </svg>
);

export const IconCamera = (p) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M23 19a2 2 0 01-2 2H3a2 2 0 01-2-2V8a2 2 0 012-2h4l2-3h6l2 3h4a2 2 0 012 2z" />
    <circle cx="12" cy="13" r="4" />
  </svg>
);

export const IconPhotos = (p) => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="3" y="3" width="18" height="18" rx="2" />
    <circle cx="8.5" cy="8.5" r="1.5" /><polyline points="21 15 16 10 5 21" />
  </svg>
);

export const IconCheck = (p) => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <polyline points="20 6 9 17 4 12" />
  </svg>
);

export const IconRetry = (p) => (
  <svg width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <polyline points="1 4 1 10 7 10" /><path d="M3.51 15a9 9 0 102.13-9.36L1 10" />
  </svg>
);

export const IconMore = (p) => (
  <svg width="18" height="5" viewBox="0 0 18 5" {...p}>
    <circle cx="2" cy="2.5" r="2" fill="currentColor" /><circle cx="9" cy="2.5" r="2" fill="currentColor" /><circle cx="16" cy="2.5" r="2" fill="currentColor" />
  </svg>
);

export const IconStar = ({ filled = false, color = 'currentColor', size = 13, ...p }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={filled ? color : 'none'} stroke={color} strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <polygon points="12,2 15.09,8.26 22,9.27 17,14.14 18.18,21.02 12,17.77 5.82,21.02 7,14.14 2,9.27 8.91,8.26" />
  </svg>
);

export const IconShareNav = (p) => (
  <svg width="16" height="18" viewBox="0 0 16 18" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M8 12V2M4.5 5.5L8 2l3.5 3.5" /><path d="M2 10.5V15a1 1 0 001 1h10a1 1 0 001-1v-4.5" />
  </svg>
);

export const IconDownload = ({ color = 'currentColor', ...p }) => (
  <svg width="15" height="15" viewBox="0 0 15 15" fill="none" stroke={color} strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M7.5 1.5v9M4 8L7.5 11.5 11 8" /><path d="M1.5 13h12" />
  </svg>
);

export const IconMapPin = (p) => (
  <svg width="13" height="16" viewBox="0 0 13 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M6.5 15S1 9.4 1 5.7a5.5 5.5 0 0111 0C12 9.4 6.5 15 6.5 15z" />
    <circle cx="6.5" cy="5.7" r="1.8" fill="currentColor" stroke="none" opacity="0.65" />
  </svg>
);

export const IconCalendar = (p) => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="1" y="2.5" width="12" height="10.5" rx="1.5" /><line x1="1" y1="6" x2="13" y2="6" />
    <line x1="4.5" y1="0.5" x2="4.5" y2="4" /><line x1="9.5" y1="0.5" x2="9.5" y2="4" />
  </svg>
);

export const IconThemePack = (p) => (
  <svg width="14" height="16" viewBox="0 0 14 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <rect x="1.5" y="1.5" width="11" height="13" rx="1" /><rect x="3.5" y="4.5" width="7" height="5.5" rx="0.5" /><line x1="3.5" y1="12" x2="10.5" y2="12" />
  </svg>
);

export const IconCollection = (p) => (
  <svg width="16" height="13" viewBox="0 0 16 13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" {...p}>
    <path d="M1 3.5h5L7.5 1H15" /><rect x="1" y="3.5" width="14" height="9" rx="1.5" />
  </svg>
);

export const IconHash = (p) => (
  <svg width="12" height="13" viewBox="0 0 12 13" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" {...p}>
    <line x1="1.5" y1="4.5" x2="10.5" y2="4.5" /><line x1="1.5" y1="8.5" x2="10.5" y2="8.5" />
    <line x1="4" y1="1.5" x2="3" y2="11.5" /><line x1="9" y1="1.5" x2="8" y2="11.5" />
  </svg>
);
