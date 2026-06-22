import { useApp } from '../state/AppContext.jsx';
import { T, inkById } from '../lib/stamp.js';
import { IconHome, IconPlus } from './Icons.jsx';

const S = {
  bg: '#1C1810',
  textDim: 'rgba(247,242,233,0.32)',
  textMuted: 'rgba(247,242,233,0.26)',
  divider: 'rgba(247,242,233,0.07)',
  hoverBg: 'rgba(247,242,233,0.06)',
  activeBorder: 'rgba(247,242,233,0.12)',
};

function SidebarPerfStrip() {
  const edge = (pos) => ({
    position: 'absolute', [pos]: -5, left: 0, right: 0, height: 10,
    backgroundImage: `radial-gradient(circle at 50% 50%, ${S.bg} 4.5px, transparent 5px)`,
    backgroundSize: '16px 10px', backgroundPosition: '8px 50%', backgroundRepeat: 'repeat-x',
  });
  return (
    <div style={{ position: 'relative', height: 14, background: 'rgba(247,242,233,0.05)', flexShrink: 0 }}>
      <div style={edge('top')} /><div style={edge('bottom')} />
    </div>
  );
}

export default function DesktopSidebar() {
  const { collections, screen, navigate, reset, startCreate } = useApp();

  const isScreenHome = screen.name === 'home';
  const activeCollId = screen.params?.collectionId;

  const navBtn = (active) => ({
    display: 'flex', alignItems: 'center', gap: 10,
    width: '100%', textAlign: 'left',
    padding: '9px 20px 9px 24px',
    border: 'none',
    borderLeft: active ? '2px solid rgba(247,242,233,0.50)' : '2px solid transparent',
    background: active ? 'rgba(247,242,233,0.06)' : 'transparent',
    color: active ? '#F7F2E9' : S.textDim,
    fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: active ? 500 : 400,
    cursor: 'pointer',
    transition: 'background 100ms, color 100ms',
  });

  return (
    <aside style={{
      width: 256, flexShrink: 0, background: S.bg,
      display: 'flex', flexDirection: 'column', height: '100vh',
      overflowY: 'auto', borderRight: `1px solid ${S.divider}`,
    }}>
      <div style={{ padding: '28px 20px 20px', flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 23, color: '#F7F2E9', letterSpacing: '-0.02em' }}>Stampt</span>
        <div style={{ width: 7, height: 7, background: '#B5481E', borderRadius: 1, flexShrink: 0 }} />
      </div>

      <SidebarPerfStrip />

      <div style={{ marginTop: 6 }}>
        <button onClick={() => reset('home')} style={navBtn(isScreenHome)}>
          <IconHome width="13" height="13" strokeWidth="1.8" />Home
        </button>
      </div>

      <div style={{ padding: '18px 20px 8px', flexShrink: 0 }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 9, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.26em', color: S.textMuted }}>Collections</span>
      </div>

      {collections.map((c) => {
        const ink = inkById(c.inkId).color;
        const active = activeCollId === c.id;
        return (
          <button key={c.id} onClick={() => navigate('album', { collectionId: c.id })} style={navBtn(active)}>
            <span style={{ display: 'inline-block', width: 6, height: 6, background: ink, borderRadius: 1, flexShrink: 0 }} />
            {c.title}
          </button>
        );
      })}

      <button
        onClick={() => {}}
        style={{
          display: 'flex', alignItems: 'center', gap: 8, width: '100%',
          padding: '8px 20px 8px 40px', border: 'none', background: 'transparent',
          color: S.textMuted, fontFamily: 'var(--font-body)', fontSize: 12, cursor: 'pointer',
          letterSpacing: '0.04em',
        }}
      >
        <IconPlus size={10} strokeWidth="2" />New Collection
      </button>

      <div style={{ flex: 1 }} />

      <SidebarPerfStrip />

      <div style={{ padding: '14px 20px 24px', flexShrink: 0 }}>
        <button
          onClick={startCreate}
          style={{
            width: '100%', background: '#B5481E', color: '#F7F2E9',
            border: 'none', borderRadius: 2,
            padding: '14px 20px',
            fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
            textTransform: 'uppercase', letterSpacing: '0.14em',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 8,
            cursor: 'pointer',
            boxShadow: '0 4px 0 rgba(181,72,30,0.5)',
          }}
        >
          <IconPlus size={11} strokeWidth="2.2" />New Stamp
        </button>
      </div>
    </aside>
  );
}
