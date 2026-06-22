import { T } from '@/lib/stamp';

/* Horizontal strip with stamp-perforation holes punched along both edges,
   using page-coloured circle overlays. `tone` controls the strip colour and
   `hole` the page colour showing through. */
export default function PerfDivider({ height = 14, tone = T.baseDeep, hole = T.base, dark = false, label = undefined }) {
  const holeColor = dark ? T.dark : hole;
  const stripBg = dark ? 'rgba(255,255,255,0.045)' : tone;
  const edge = (which) => ({
    position: 'absolute', [which]: -5, left: 0, right: 0, height: 10,
    backgroundImage: `radial-gradient(circle at 50% 50%, ${holeColor} 4px, transparent 4.5px)`,
    backgroundSize: '16px 10px', backgroundPosition: '8px 50%', backgroundRepeat: 'repeat-x',
  });
  return (
    <div style={{ position: 'relative', height, background: stripBg, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      <div style={edge('top')} />
      {label && (
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: 'var(--tracking-stamp)', color: T.inkFaint, position: 'relative', zIndex: 2 }}>{label}</span>
      )}
      <div style={edge('bottom')} />
    </div>
  );
}
