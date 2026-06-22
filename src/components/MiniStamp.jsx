import { T, perfMask, inkById } from '../lib/stamp.js';

/* Tiny engraved stamp shown inside a collection card on Home. */
export default function MiniStamp({ inkId, series, denom, date }) {
  const ink = inkById(inkId).color;
  const mask = perfMask(3.5, 11);
  return (
    <div style={{ filter: 'drop-shadow(1px 2px 6px rgba(28,24,16,0.17))' }}>
      <div style={{ background: T.baseStamp, width: 136, padding: '8px 8px 9px', display: 'flex', flexDirection: 'column', gap: 6, WebkitMask: mask, mask }}>
        <div style={{ width: '100%', aspectRatio: '4/5', position: 'relative', overflow: 'hidden' }}>
          <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(45deg,${ink} 0,${ink} .5px,transparent 0,transparent 50%),repeating-linear-gradient(-45deg,${ink} 0,${ink} .5px,transparent 0,transparent 50%)`, backgroundSize: '7px 7px', opacity: 0.12 }} />
        </div>
        <div style={{ borderTop: `1px solid ${ink}1E`, paddingTop: 5, display: 'flex', flexDirection: 'column', gap: 2 }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 6.5, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.20em', color: ink, opacity: 0.65 }}>{series}</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'baseline' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 14, lineHeight: 1.1, letterSpacing: '-0.01em', color: ink }}>Untitled</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 600, color: ink }}>{denom}</span>
          </div>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 5.5, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.18em', color: ink, opacity: 0.55 }}>Stampt · {date}</span>
        </div>
      </div>
    </div>
  );
}
