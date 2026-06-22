import { T, THUMB, perfMask, inkById, hatchFor } from '../lib/stamp.js';

/* Compact engraved stamp for album grids and covers. `size` is 'SM' or 'LG'.
   Always renders as CSS crosshatch (no photo) for a clean archival grid. */
export default function StampThumb({ stamp, size = 'SM', seriesLabel }) {
  const sz = THUMB[size];
  const isLG = size === 'LG';
  const family = inkById(stamp.inkId);
  const ink = family.color;
  const shadow = family.shadow.replace('0.52', '0.40');
  const hatch = hatchFor(stamp.id);
  const mask = perfMask(sz.pr, sz.pg);
  const series = seriesLabel || stamp.series || 'Archive Series';

  return (
    <div style={{ filter: `drop-shadow(1px ${isLG ? 5 : 3}px ${isLG ? 18 : 10}px ${shadow})` }}>
      <div style={{ width: sz.w, height: sz.h, background: T.baseStamp, WebkitMask: mask, mask, position: 'relative', display: 'flex', flexDirection: 'column' }}>
        <div style={{ flex: 1, margin: sz.pr, padding: sz.ip, display: 'flex', flexDirection: 'column' }}>
          {/* Series header */}
          <div style={{ flexShrink: 0, height: sz.hh, display: 'flex', alignItems: 'center', borderBottom: `0.5px solid ${ink}1E`, marginBottom: sz.hg }}>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: isLG ? 7.5 : 6, letterSpacing: '0.26em', textTransform: 'uppercase', color: ink, opacity: 0.4, overflow: 'hidden', whiteSpace: 'nowrap' }}>{series}</span>
          </div>

          {/* Engraved illustration */}
          <div style={{ flexShrink: 0, width: sz.cw, height: sz.ph, background: T.baseStamp, marginBottom: sz.fg, position: 'relative', overflow: 'hidden' }}>
            <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(${hatch.a1}deg, ${ink} 0, ${ink} 0.5px, transparent 0, transparent ${hatch.d}px)`, opacity: 0.22 }} />
            {hatch.a2 != null && <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(${hatch.a2}deg, ${ink} 0, ${ink} 0.5px, transparent 0, transparent ${hatch.d * 1.5}px)`, opacity: 0.1 }} />}
            <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 50%, transparent 42%, ${ink}0E 100%)`, pointerEvents: 'none' }} />
          </div>

          {/* Footer */}
          <div style={{ flex: 1, borderTop: `0.5px solid ${ink}18`, paddingTop: isLG ? 7 : 5, display: 'flex', flexDirection: 'column', gap: 2, overflow: 'hidden' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: isLG ? 16 : 12, fontStyle: 'italic', lineHeight: 1.2, color: ink, letterSpacing: '-0.01em', overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{stamp.subject}</span>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: isLG ? 6.5 : 5.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: ink, opacity: 0.38 }}>{stamp.location}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: isLG ? 15 : 11, fontWeight: 600, color: ink, opacity: 0.5, letterSpacing: '-0.01em' }}>{stamp.denom}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
