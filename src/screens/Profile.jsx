import { useApp, useIsDesktop } from '../state/AppContext.jsx';
import { T } from '../lib/stamp.js';
import PerfDivider from '../components/PerfDivider.jsx';
import BottomNav from '../components/BottomNav.jsx';
import { IconUser } from '../components/Icons.jsx';

/* Archival "collector's record" — the Profile tab. */
export default function Profile() {
  const { collections } = useApp();
  const desktop = useIsDesktop();
  const stampCount = collections.reduce((n, c) => n + c.stamps.length, 0);

  const Stat = ({ value, label }) => (
    <div style={{ flex: 1, textAlign: 'center', padding: '14px 0' }}>
      <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, color: T.ink, lineHeight: 1, letterSpacing: '-0.02em' }}>{value}</div>
      <div style={{ fontFamily: 'var(--font-body)', fontSize: 9, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.2em', color: T.inkFaint, marginTop: 7 }}>{label}</div>
    </div>
  );

  const Row = ({ label }) => (
    <div style={{ padding: '15px 24px', borderBottom: `1px solid ${T.borderFaint}`, fontFamily: 'var(--font-body)', fontSize: 14, color: T.inkMuted, display: 'flex', justifyContent: 'space-between', alignItems: 'center', cursor: 'pointer' }}>
      <span>{label}</span>
      <span style={{ color: T.inkFaint, opacity: 0.5 }}>›</span>
    </div>
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 20px 18px', flexShrink: 0 }}>
        <div style={{ width: 72, height: 72, borderRadius: '50%', background: '#1C2B4A', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 12 }}>
          <IconUser stroke="#F7F2E9" width="32" height="32" />
        </div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 24, color: T.ink, letterSpacing: '-0.02em' }}>The Archivist</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: T.inkFaint, marginTop: 5, opacity: 0.72 }}>Member · MMXXVI</div>
      </div>

      <PerfDivider />

      <div className="scroller" style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ display: 'flex', padding: '6px 16px', borderBottom: `1px solid ${T.borderFaint}` }}>
          <Stat value={stampCount} label="Stamps" />
          <div style={{ width: 1, background: T.borderFaint, margin: '12px 0' }} />
          <Stat value={collections.length} label="Collections" />
          <div style={{ width: 1, background: T.borderFaint, margin: '12px 0' }} />
          <Stat value="4" label="Ink Families" />
        </div>
        <Row label="Account & Sign-in" />
        <Row label="Theme Packs" />
        <Row label="Export Quality" />
        <Row label="Notifications" />
        <Row label="About Stampt" />
      </div>

      {!desktop && <BottomNav active="profile" />}
    </div>
  );
}
