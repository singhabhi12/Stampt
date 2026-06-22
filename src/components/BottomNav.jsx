import { useApp } from '../state/AppContext.jsx';
import { T } from '../lib/stamp.js';
import { IconHome, IconGrid, IconUser, IconPlus } from './Icons.jsx';

const ACCENT = '#B5481E';

/* Fixed bottom navigation with an elevated central Create action. */
export default function BottomNav({ active = 'home' }) {
  const { reset, startCreate } = useApp();

  const Item = ({ id, icon, label, onClick }) => {
    const isActive = active === id;
    return (
      <div
        onClick={onClick}
        style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, cursor: 'pointer', opacity: isActive ? 1 : 0.42, flex: 1 }}
      >
        <span style={{ color: isActive ? ACCENT : T.ink, display: 'flex' }}>{icon}</span>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 9, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.14em', color: isActive ? ACCENT : T.inkMuted }}>{label}</span>
      </div>
    );
  };

  return (
    <div style={{ height: 80, background: T.base, borderTop: `1px solid ${T.borderFaint}`, display: 'flex', alignItems: 'flex-start', padding: '10px 0 0', flexShrink: 0, position: 'relative' }}>
      <Item id="home" icon={<IconHome />} label="Home" onClick={() => reset('home')} />
      <Item id="stamps" icon={<IconGrid />} label="Stamps" onClick={() => reset('stamps')} />

      {/* Create — elevated */}
      <div onClick={startCreate} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3, marginTop: -20, cursor: 'pointer' }}>
        <div style={{ width: 52, height: 52, borderRadius: '50%', background: ACCENT, display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 4px 14px rgba(181,72,30,0.44)' }}>
          <IconPlus stroke="#F7F2E9" />
        </div>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 9, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.14em', color: ACCENT }}>Create</span>
      </div>

      <Item id="profile" icon={<IconUser />} label="Profile" onClick={() => reset('profile')} />
    </div>
  );
}
