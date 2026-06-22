import { T } from '../lib/stamp.js';

/* iOS-style status bar. `dark` flips to a white treatment for dark screens. */
export default function StatusBar({ dark = false }) {
  const fill = dark ? '#FFFFFF' : T.ink;
  const dim = dark ? 0.45 : 0.30;
  const time = dark ? 'rgba(255,255,255,0.85)' : T.ink;

  return (
    <div style={{ height: 50, flexShrink: 0, display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', padding: '0 28px 8px' }}>
      <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 600, color: time, letterSpacing: '-0.01em' }}>9:41</span>
      <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
        {/* Signal */}
        <svg width="17" height="12" viewBox="0 0 17 12" fill="none">
          <rect x="0" y="6" width="3" height="6" rx=".8" fill={fill} opacity={dim} />
          <rect x="4.5" y="4" width="3" height="8" rx=".8" fill={fill} opacity={dim} />
          <rect x="9" y="1.5" width="3" height="10.5" rx=".8" fill={fill} opacity={dark ? 0.45 : 0.55} />
          <rect x="13.5" y="0" width="3" height="12" rx=".8" fill={fill} />
        </svg>
        {/* WiFi */}
        <svg width="16" height="12" viewBox="0 0 16 12" fill="none">
          <path d="M8 9.5a1 1 0 110 2 1 1 0 010-2z" fill={fill} />
          <path d="M5.1 7A4.1 4.1 0 0110.9 7" stroke={fill} strokeWidth="1.3" strokeLinecap="round" />
          <path d="M2.3 4.2A8.2 8.2 0 0113.7 4.2" stroke={fill} strokeWidth="1.3" strokeLinecap="round" opacity={dark ? 0.4 : 0.38} />
        </svg>
        {/* Battery */}
        <svg width="25" height="12" viewBox="0 0 25 12" fill="none">
          <rect x=".6" y=".6" width="20.8" height="10.8" rx="2.4" stroke={fill} strokeOpacity={dark ? 0.4 : 0.35} strokeWidth="1.2" />
          <rect x="22" y="4" width="2.5" height="4" rx="1.2" fill={fill} opacity={dark ? 0.3 : 0.28} />
          <rect x="2" y="2" width="14" height="8" rx="1.5" fill={fill} />
        </svg>
      </div>
    </div>
  );
}
