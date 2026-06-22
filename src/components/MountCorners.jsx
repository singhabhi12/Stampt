import { T } from '../lib/stamp.js';

/* Four L-bracket corner marks — the "photo-album mount" motif. Absolutely
   positioned against the nearest positioned ancestor. */
export default function MountCorners({ size = 14, color = T.border, thick = 1.6 }) {
  const b = `${thick}px solid ${color}`;
  return (
    <>
      <div style={{ position: 'absolute', top: 0, left: 0, width: size, height: size, borderTop: b, borderLeft: b, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', top: 0, right: 0, width: size, height: size, borderTop: b, borderRight: b, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 0, left: 0, width: size, height: size, borderBottom: b, borderLeft: b, pointerEvents: 'none' }} />
      <div style={{ position: 'absolute', bottom: 0, right: 0, width: size, height: size, borderBottom: b, borderRight: b, pointerEvents: 'none' }} />
    </>
  );
}
