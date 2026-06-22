import { useApp, useIsDesktop } from '../state/AppContext.jsx';
import { T } from '../lib/stamp.js';
import PerfDivider from '../components/PerfDivider.jsx';
import BottomNav from '../components/BottomNav.jsx';
import StampThumb from '../components/StampThumb.jsx';
import MountCorners from '../components/MountCorners.jsx';
import { THUMB } from '../lib/stamp.js';

/* Flat archive of every stamp across all collections — the "Stamps" tab. */
export default function StampsGallery() {
  const { collections, navigate } = useApp();
  const desktop = useIsDesktop();
  const all = collections.flatMap((c) => c.stamps.map((s) => ({ stamp: s, collection: c })));

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ padding: desktop ? '52px 64px 10px' : '14px 20px 10px', flexShrink: 0 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: desktop ? 52 : 26, letterSpacing: '-0.025em', color: T.ink, lineHeight: 1 }}>All Stamps</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: desktop ? 11 : 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: T.inkFaint, marginTop: desktop ? 10 : 5, opacity: 0.75 }}>{all.length} in your archive</div>
      </div>
      <PerfDivider />

      <div className="scroller grid-stamps" style={{ flex: 1, overflowY: 'auto', padding: desktop ? '24px 64px 40px' : '14px 20px 20px', alignContent: 'start' }}>
        {all.map(({ stamp, collection }) => (
          <div key={`${collection.id}-${stamp.id}`} style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
            <div onClick={() => navigate('detail', { collectionId: collection.id, stampId: stamp.id })} style={{ position: 'relative', height: THUMB.SM.h + 24, cursor: 'pointer' }}>
              <MountCorners size={10} color={T.border} thick={1.4} />
              <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }}>
                <StampThumb stamp={stamp} size="SM" seriesLabel={collection.series} />
              </div>
            </div>
            <div>
              <div style={{ fontFamily: 'var(--font-mono)', fontSize: 6.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: T.inkFaint, opacity: 0.55, marginBottom: 2 }}>{collection.title}</div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontStyle: 'italic', lineHeight: 1.25, color: T.ink }}>{stamp.subject}</div>
            </div>
          </div>
        ))}
      </div>

      {!desktop && <BottomNav active="stamps" />}
    </div>
  );
}
