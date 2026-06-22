import { Fragment } from 'react';
import { STAMP } from '../lib/stamp.js';

/* Theme-pack border overlays drawn over a full composited stamp body.
   Geometry comes from the shared STAMP constants so frames line up with the
   photo/footer bands exactly as in the design. */

const { W, H, PHY, PH } = STAMP;

/* Japanese Imperial Archive — corner mon circles, double rule, mid-edge dots. */
export function JapaneseFrame({ ink }) {
  const m1 = 7, m2 = 11, monOuter = 8.5, monInner = 3.8;
  const corners = [[m1, m1], [W - m1, m1], [m1, H - m1], [W - m1, H - m1]];
  const hPts = [0.25, 0.5, 0.75];
  const vPts = [0.33, 0.5, 0.67];
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', inset: 0, display: 'block', pointerEvents: 'none' }}>
      <rect x={m1} y={m1} width={W - m1 * 2} height={H - m1 * 2} fill="none" stroke={ink} strokeWidth="1" opacity="0.46" />
      <rect x={m2} y={m2} width={W - m2 * 2} height={H - m2 * 2} fill="none" stroke={ink} strokeWidth="0.5" opacity="0.22" />
      {corners.map(([cx, cy], i) => (
        <g key={i}>
          <circle cx={cx} cy={cy} r={monOuter} fill={ink} opacity="0.78" />
          <circle cx={cx} cy={cy} r={monInner} fill="#F0EAD6" />
        </g>
      ))}
      {hPts.map((t, i) => {
        const x = m1 + (W - m1 * 2) * t, isC = t === 0.5;
        return (
          <Fragment key={`h${i}`}>
            <circle cx={x} cy={m1} r={isC ? 3.2 : 2.1} fill={ink} opacity={isC ? 0.62 : 0.36} />
            <circle cx={x} cy={H - m1} r={isC ? 3.2 : 2.1} fill={ink} opacity={isC ? 0.62 : 0.36} />
          </Fragment>
        );
      })}
      {vPts.map((t, i) => {
        const y = m1 + (H - m1 * 2) * t, isC = t === 0.5;
        return (
          <Fragment key={`v${i}`}>
            <circle cx={m1} cy={y} r={isC ? 3.2 : 2.1} fill={ink} opacity={isC ? 0.62 : 0.36} />
            <circle cx={W - m1} cy={y} r={isC ? 3.2 : 2.1} fill={ink} opacity={isC ? 0.62 : 0.36} />
          </Fragment>
        );
      })}
    </svg>
  );
}

/* Explorer's Passport — corner L-brackets, cartographic grid, compass rose. */
export function PassportFrame({ ink }) {
  const m = 8, tk = 14;
  const halfW = W / 2, photoMidY = PHY + PH / 2;
  return (
    <svg width={W} height={H} viewBox={`0 0 ${W} ${H}`} style={{ position: 'absolute', inset: 0, display: 'block', pointerEvents: 'none' }}>
      <rect x={m} y={m} width={W - m * 2} height={H - m * 2} fill="none" stroke={ink} strokeWidth="0.8" opacity="0.38" />
      {/* Corner L-brackets */}
      {[[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]].map(([x, y, sx, sy], i) => (
        <Fragment key={i}>
          <line x1={x} y1={y} x2={x + tk * sx} y2={y} stroke={ink} strokeWidth="2.8" strokeLinecap="round" opacity="0.80" />
          <line x1={x} y1={y} x2={x} y2={y + tk * sy} stroke={ink} strokeWidth="2.8" strokeLinecap="round" opacity="0.80" />
        </Fragment>
      ))}
      {/* Cartographic grid within the photo band */}
      <g opacity="0.14">
        <line x1={m} y1={PHY + PH * 0.33} x2={W - m} y2={PHY + PH * 0.33} stroke={ink} strokeWidth="0.5" strokeDasharray="3.5 4" />
        <line x1={m} y1={PHY + PH * 0.67} x2={W - m} y2={PHY + PH * 0.67} stroke={ink} strokeWidth="0.5" strokeDasharray="3.5 4" />
        <line x1={halfW} y1={PHY} x2={halfW} y2={PHY + PH} stroke={ink} strokeWidth="0.5" />
      </g>
      {/* Compass rose */}
      <g transform={`translate(${halfW} ${photoMidY})`} opacity="0.26">
        <circle r="10" fill="none" stroke={ink} strokeWidth="0.8" />
        <circle r="3.5" fill="none" stroke={ink} strokeWidth="0.5" />
        <line x1="0" y1="-15" x2="0" y2="15" stroke={ink} strokeWidth="0.7" />
        <line x1="-15" y1="0" x2="15" y2="0" stroke={ink} strokeWidth="0.7" />
        <polygon points="0,-15 -3.8,-7.5 3.8,-7.5" fill={ink} />
      </g>
    </svg>
  );
}

/* Circular cancellation postmark — overlaps the stamp's corner. */
export function Postmark({ ink, isJapanese, date = 'VI · 2026' }) {
  const r = 26, cx = 30, cy = 31, kl = 52;
  const w = cx + r + 3 + kl, h = cy + r + 4;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block', overflow: 'visible' }}>
      {[-10, 0, 10].map((dy, i) => (
        <line key={i} x1={cx + r + 2} y1={cy + dy} x2={cx + r + kl} y2={cy + dy} stroke={ink} strokeWidth="1.9" strokeLinecap="round" />
      ))}
      <circle cx={cx} cy={cy} r={r} fill="none" stroke={ink} strokeWidth="1.9" />
      <circle cx={cx} cy={cy} r={r - 6.5} fill="none" stroke={ink} strokeWidth="0.65" opacity="0.48" />
      <line x1={cx - 14} y1={cy} x2={cx + 14} y2={cy} stroke={ink} strokeWidth="0.65" opacity="0.55" />
      <text x={cx} y={cy - 7} textAnchor="middle" style={{ fontFamily: 'var(--font-body)', fontSize: '8.5px', fontWeight: 500, letterSpacing: '0.16em', fill: ink }}>
        {isJapanese ? 'NIPPON' : 'TERRAE'}
      </text>
      <text x={cx} y={cy + 13} textAnchor="middle" style={{ fontFamily: 'var(--font-mono)', fontSize: '7.5px', fill: ink, opacity: 0.78 }}>
        {date}
      </text>
    </svg>
  );
}
