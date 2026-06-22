import { Fragment, useState } from 'react';
import { useApp, useIsDesktop } from '../state/AppContext.jsx';
import { T, INK_FAMILIES, THEME_PACKS, perfMask } from '../lib/stamp.js';
import PerfDivider from '../components/PerfDivider.jsx';
import { IconBack } from '../components/Icons.jsx';

const PREVIEW_MASK = perfMask(5, 15);

function SectionLabel({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ fontFamily: 'var(--font-body)', fontSize: 9.5, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.24em', color: T.inkFaint, whiteSpace: 'nowrap' }}>{children}</span>
      <div style={{ flex: 1, height: 1, background: T.borderFaint }} />
    </div>
  );
}

function PreviewStamp({ family, theme, photoUrl }) {
  const W = 170;
  const imgH = Math.round((W - 22) * 5 / 4);
  const ink = family.color;
  const seriesLabel = theme ? theme.series : '— · —';
  const countryLabel = theme ? theme.country.split(' ')[0] : 'STAMPT';

  return (
    <div style={{ filter: `drop-shadow(2px 5px 16px ${family.shadow})`, transition: 'filter 320ms ease' }}>
      <div style={{ width: W, background: T.baseStamp, padding: '11px 11px 13px', WebkitMask: PREVIEW_MASK, mask: PREVIEW_MASK, display: 'flex', flexDirection: 'column' }}>
        <div style={{ width: '100%', height: imgH, overflow: 'hidden', background: T.baseStamp, position: 'relative' }}>
          {photoUrl ? (
            <img src={photoUrl} alt="" draggable="false" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '72% center', display: 'block', userSelect: 'none', filter: family.filter, transition: 'filter 320ms var(--ease-stamp)' }} />
          ) : (
            <>
              <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(45deg,${ink} 0,${ink} .5px,transparent 0,transparent 7px),repeating-linear-gradient(-45deg,${ink} 0,${ink} .5px,transparent 0,transparent 10px)`, opacity: 0.2, transition: 'background-image 320ms ease' }} />
              <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 45%, transparent 30%, ${ink}1A 100%)` }} />
            </>
          )}
        </div>
        <div style={{ borderTop: `1px solid ${ink}40`, paddingTop: 7, marginTop: 8, display: 'flex', flexDirection: 'column', gap: 2, transition: 'border-color 320ms ease' }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 7.5, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: ink, opacity: 0.6 }}>{seriesLabel}</span>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end', marginTop: 3 }}>
            <div>
              <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontStyle: 'italic', color: ink, letterSpacing: '-0.01em', lineHeight: 1.15 }}>Preview</div>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 7, color: ink, opacity: 0.48, letterSpacing: '0.20em', textTransform: 'uppercase' }}>{countryLabel} · 2026</span>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 17, fontWeight: 500, color: ink, opacity: 0.72, letterSpacing: '-0.02em' }}>1</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function InkSwatch({ family, selected, onTap }) {
  const [pressed, setPressed] = useState(false);
  return (
    <button
      onPointerDown={() => setPressed(true)} onPointerUp={() => { setPressed(false); onTap(); }} onPointerLeave={() => setPressed(false)}
      style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 7, background: 'none', border: 'none', cursor: 'pointer', padding: 0, WebkitTapHighlightColor: 'transparent', transform: pressed ? 'scale(0.91)' : selected ? 'translateY(-2px)' : 'scale(1)', transition: 'transform 100ms ease' }}
    >
      <div style={{ width: 64, height: 54, background: family.color, borderRadius: 2, outline: selected ? `2.5px solid ${family.color}` : '2.5px solid transparent', outlineOffset: selected ? 3 : 0, boxShadow: selected ? `0 4px 0 ${family.shadow}, 0 6px 18px ${family.shadow.replace('0.52', '0.20')}` : '0 2px 6px rgba(28,24,16,0.16)', transition: 'outline 180ms ease, outline-offset 180ms ease, box-shadow 200ms ease', position: 'relative', overflow: 'hidden', flexShrink: 0 }}>
        <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(160deg, rgba(255,255,255,0.12) 0%, transparent 55%)', pointerEvents: 'none' }} />
        {selected && (
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="20" height="15" viewBox="0 0 20 15" fill="none"><polyline points="1.5 7.5 7.5 13.5 18.5 1.5" stroke="rgba(247,242,233,0.88)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        )}
      </div>
      <span style={{ fontFamily: 'var(--font-body)', fontSize: 8.5, fontWeight: selected ? 500 : 400, textTransform: 'uppercase', letterSpacing: '0.14em', color: selected ? family.color : T.inkFaint, transition: 'color 200ms ease', whiteSpace: 'nowrap' }}>{family.short}</span>
    </button>
  );
}

/* Frame thumbnails (small, for the theme cards) */
function JapaneseThumb({ color, w = 66, h = 84 }) {
  const m = 9, iw = w - m * 2, ih = h - m * 2;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block', flexShrink: 0 }}>
      <rect x={m + 4} y={m + 4} width={iw - 8} height={ih - 8} fill={color} opacity="0.07" />
      <rect x={m} y={m} width={iw} height={ih} fill="none" stroke={color} strokeWidth="1" opacity="0.70" />
      <rect x={m + 3.5} y={m + 3.5} width={iw - 7} height={ih - 7} fill="none" stroke={color} strokeWidth="0.5" opacity="0.38" />
      <line x1={m + 4} y1={m + 13} x2={w - m - 4} y2={m + 13} stroke={color} strokeWidth="0.5" opacity="0.38" />
      {[[m, m], [w - m, m], [m, h - m], [w - m, h - m]].map(([cx, cy], i) => <circle key={i} cx={cx} cy={cy} r="5.5" fill={color} opacity="0.88" />)}
      {[[m, m], [w - m, m], [m, h - m], [w - m, h - m]].map(([cx, cy], i) => <circle key={'i' + i} cx={cx} cy={cy} r="2.5" fill="#F0EAD6" opacity="0.95" />)}
      {[0.3, 0.5, 0.7].map((t, i) => (
        <Fragment key={i}>
          <circle cx={m + iw * t} cy={m} r={t === 0.5 ? 2.2 : 1.6} fill={color} opacity={t === 0.5 ? 0.72 : 0.44} />
          <circle cx={m + iw * t} cy={h - m} r={t === 0.5 ? 2.2 : 1.6} fill={color} opacity={t === 0.5 ? 0.72 : 0.44} />
        </Fragment>
      ))}
    </svg>
  );
}
function PassportThumb({ color, w = 66, h = 84 }) {
  const m = 8, tk = 8, iw = w - m * 2, ih = h - m * 2, cx = w / 2, cy = h / 2;
  return (
    <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ display: 'block', flexShrink: 0 }}>
      <rect x={m + 4} y={m + 4} width={iw - 8} height={ih - 8} fill={color} opacity="0.07" />
      <rect x={m} y={m} width={iw} height={ih} fill="none" stroke={color} strokeWidth="1" opacity="0.62" />
      {[[m, m, 1, 1], [w - m, m, -1, 1], [m, h - m, 1, -1], [w - m, h - m, -1, -1]].map(([x, y, sx, sy], i) => (
        <Fragment key={i}>
          <line x1={x} y1={y} x2={x + tk * sx} y2={y} stroke={color} strokeWidth="2.2" strokeLinecap="round" opacity="0.88" />
          <line x1={x} y1={y} x2={x} y2={y + tk * sy} stroke={color} strokeWidth="2.2" strokeLinecap="round" opacity="0.88" />
        </Fragment>
      ))}
      <line x1={m} y1={m + ih * 0.33} x2={w - m} y2={m + ih * 0.33} stroke={color} strokeWidth="0.4" strokeDasharray="2.5 3" opacity="0.32" />
      <line x1={m} y1={cy} x2={w - m} y2={cy} stroke={color} strokeWidth="0.5" opacity="0.28" />
      <line x1={m} y1={m + ih * 0.67} x2={w - m} y2={m + ih * 0.67} stroke={color} strokeWidth="0.4" strokeDasharray="2.5 3" opacity="0.32" />
      <line x1={cx} y1={m} x2={cx} y2={h - m} stroke={color} strokeWidth="0.4" opacity="0.22" />
      <circle cx={cx} cy={cy} r="6" fill="none" stroke={color} strokeWidth="0.7" opacity="0.48" />
      <line x1={cx} y1={cy - 9.5} x2={cx} y2={cy + 9.5} stroke={color} strokeWidth="0.7" opacity="0.48" />
      <line x1={cx - 9.5} y1={cy} x2={cx + 9.5} y2={cy} stroke={color} strokeWidth="0.7" opacity="0.48" />
      <polygon points={`${cx},${cy - 9.5} ${cx - 2.5},${cy - 4} ${cx + 2.5},${cy - 4}`} fill={color} opacity="0.72" />
    </svg>
  );
}

function ThemeCard({ theme, ink, selected, onTap }) {
  const [pressed, setPressed] = useState(false);
  const Thumb = theme.id === 'japanese' ? JapaneseThumb : PassportThumb;
  return (
    <div role="button"
      onPointerDown={() => setPressed(true)} onPointerUp={() => { setPressed(false); onTap(); }} onPointerLeave={() => setPressed(false)}
      style={{ display: 'flex', gap: 14, alignItems: 'stretch', padding: '13px 13px 13px 14px', background: selected ? `${ink}0D` : T.baseDeep, border: selected ? `1.5px solid ${ink}60` : `1.5px solid ${T.border}`, borderRadius: 2, cursor: 'pointer', transition: 'background 200ms ease, border-color 200ms ease', transform: pressed ? 'scale(0.987)' : 'scale(1)', WebkitTapHighlightColor: 'transparent', userSelect: 'none' }}
    >
      <div style={{ flexShrink: 0, display: 'flex', alignItems: 'center' }}><Thumb color={ink} /></div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', paddingTop: 2, minWidth: 0 }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 8.5, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: T.inkFaint }}>{theme.series}</span>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, lineHeight: 1.18, color: T.ink, letterSpacing: '-0.01em', marginTop: 4 }}>{theme.name}</span>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 10.5, lineHeight: 1.5, color: T.inkFaint, marginTop: 6 }}>{theme.desc}</span>
        <div style={{ marginTop: 'auto', paddingTop: 10, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 7.5, color: T.inkFaint, opacity: 0.75, letterSpacing: '0.14em', textTransform: 'uppercase' }}>{theme.country}</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 7.5, color: T.inkFaint, opacity: 0.5 }}>{theme.released}</span>
        </div>
      </div>
      <div style={{ flexShrink: 0, alignSelf: 'flex-start', paddingTop: 1 }}>
        {selected ? (
          <div style={{ width: 20, height: 20, borderRadius: '50%', background: ink, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="11" height="9" viewBox="0 0 11 9" fill="none"><polyline points="1 4.5 4.5 8 10 1" stroke="rgba(247,242,233,0.95)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </div>
        ) : (
          <div style={{ width: 20, height: 20, borderRadius: '50%', border: `1.5px solid ${T.border}` }} />
        )}
      </div>
    </div>
  );
}

function PickerContent({ inkId, setInkId, themeId, setThemeId, family, theme, create, canCreate, btnP, setBtnP, photoUrl }) {
  return (
    <>
      <div style={{ padding: '0 24px 22px' }}>
        <SectionLabel>Ink Family</SectionLabel>
        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 14 }}>
          {INK_FAMILIES.map((f) => <InkSwatch key={f.id} family={f} selected={f.id === inkId} onTap={() => setInkId(f.id)} />)}
        </div>
      </div>

      <PerfDivider />

      <div style={{ padding: '20px 24px 10px' }}>
        <SectionLabel>Theme Pack</SectionLabel>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginTop: 14 }}>
          {THEME_PACKS.map((t) => <ThemeCard key={t.id} theme={t} ink={family.color} selected={t.id === themeId} onTap={() => setThemeId((p) => (p === t.id ? null : t.id))} />)}
          <div style={{ display: 'flex', gap: 14, alignItems: 'center', padding: '12px 13px', border: `1.5px dashed ${T.border}`, borderRadius: 2, opacity: 0.55 }}>
            <div style={{ width: 66, height: 84, flexShrink: 0, border: `1.5px dashed ${T.border}`, borderRadius: 1, background: T.baseDeep, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="22" height="22" viewBox="0 0 22 22" fill="none"><line x1="11" y1="3" x2="11" y2="19" stroke={T.inkFaint} strokeWidth="1.6" strokeLinecap="round" /><line x1="3" y1="11" x2="19" y2="11" stroke={T.inkFaint} strokeWidth="1.6" strokeLinecap="round" /></svg>
            </div>
            <div>
              <span style={{ display: 'block', fontFamily: 'var(--font-body)', fontSize: 9, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.20em', color: T.inkFaint }}>More Packs</span>
              <span style={{ display: 'block', fontFamily: 'var(--font-display)', fontSize: 14, color: T.inkMuted, marginTop: 5, lineHeight: 1.3 }}>New series arriving soon</span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

export default function InkThemePicker() {
  const { draft, updateDraft, goBack, navigate } = useApp();
  const desktop = useIsDesktop();
  const [inkId, setInkId] = useState(draft.inkId || 'terra');
  const [themeId, setThemeId] = useState(draft.themeId || null);
  const [btnP, setBtnP] = useState(false);

  const family = INK_FAMILIES.find((f) => f.id === inkId);
  const theme = THEME_PACKS.find((t) => t.id === themeId) || null;
  const canCreate = !!themeId;

  const create = () => {
    if (!canCreate) return;
    updateDraft({ inkId, themeId });
    navigate('stage1');
  };

  if (desktop) {
    return (
      <div style={{ flex: 1, display: 'flex', height: '100%', overflow: 'hidden' }}>
        <div style={{ width: '46%', borderRight: `1px solid ${T.borderFaint}`, background: T.baseDeep, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48, flexDirection: 'column', gap: 20, overflowY: 'auto' }}>
          <PreviewStamp family={family} theme={theme} photoUrl={draft.photoUrl} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 7 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: family.color, transition: 'background 320ms ease' }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: family.color, transition: 'color 320ms ease' }}>{family.label} Ink</span>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: T.inkFaint, letterSpacing: '0.08em', opacity: 0.6 }}>Color preview · AI generates the real engraving</span>
        </div>
        <div style={{ flex: 1, padding: '48px 52px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: T.ink, letterSpacing: '-0.02em', marginBottom: 8 }}>Ink & Theme</h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: T.inkFaint, marginBottom: 24, lineHeight: 1.55 }}>Choose an ink family and frame theme for your stamp.</p>
          <PickerContent inkId={inkId} setInkId={setInkId} themeId={themeId} setThemeId={setThemeId} family={family} theme={theme} create={create} canCreate={canCreate} btnP={btnP} setBtnP={setBtnP} photoUrl={draft.photoUrl} />
          <div style={{ height: 24 }} />
          <button onClick={create}
            onPointerDown={() => canCreate && setBtnP(true)} onPointerUp={() => setBtnP(false)} onPointerLeave={() => setBtnP(false)}
            style={{ width: '100%', height: 54, border: 'none', borderRadius: 2, background: canCreate ? family.color : T.border, color: canCreate ? T.base : T.inkFaint, fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.12em', cursor: canCreate ? 'pointer' : 'default', boxShadow: canCreate && !btnP ? `0 3px 0 ${family.shadow}` : 'none', transform: btnP && canCreate ? 'translateY(3px)' : 'translateY(0)', transition: 'transform 80ms ease, box-shadow 80ms ease, background 280ms ease, color 280ms ease', marginTop: 'auto', flexShrink: 0 }}>
            {canCreate ? 'Create Stamp' : 'Choose a Theme Pack'}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: T.base, position: 'relative' }}>
      <div style={{ height: 44, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', borderBottom: `1px solid ${T.borderFaint}` }}>
        <button onClick={goBack} style={{ width: 36, height: 36, border: 'none', borderRadius: '50%', background: 'rgba(28,24,16,0.06)', color: T.inkMuted, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconBack /></button>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: T.inkFaint }}>Ink &amp; Theme</span>
        <button onClick={() => { updateDraft({ inkId, themeId: themeId || 'japanese' }); navigate('stage1'); }} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 13, color: T.inkFaint, padding: '4px 0' }}>Skip</button>
      </div>

      <div className="scroller" style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '24px 24px 16px' }}>
          <PreviewStamp family={family} theme={theme} photoUrl={draft.photoUrl} />
          <div style={{ marginTop: 14, display: 'flex', alignItems: 'center', gap: 7 }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: family.color, transition: 'background 320ms ease' }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: family.color, transition: 'color 320ms ease' }}>{family.label} Ink</span>
          </div>
        </div>

        <PickerContent inkId={inkId} setInkId={setInkId} themeId={themeId} setThemeId={setThemeId} family={family} theme={theme} create={create} canCreate={canCreate} btnP={btnP} setBtnP={setBtnP} photoUrl={draft.photoUrl} />
        <div style={{ height: 14 }} />
      </div>

      <div style={{ position: 'absolute', bottom: 90, left: 0, right: 0, height: 40, background: `linear-gradient(to top, ${T.base} 0%, transparent 100%)`, pointerEvents: 'none', zIndex: 5 }} />

      <div style={{ flexShrink: 0, padding: '12px 24px 38px', background: T.base, borderTop: `1px solid ${T.borderFaint}`, position: 'relative', zIndex: 10 }}>
        <button onClick={create}
          onPointerDown={() => canCreate && setBtnP(true)} onPointerUp={() => setBtnP(false)} onPointerLeave={() => setBtnP(false)}
          style={{ width: '100%', height: 54, border: 'none', borderRadius: 2, background: canCreate ? family.color : T.border, color: canCreate ? T.base : T.inkFaint, fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.12em', cursor: canCreate ? 'pointer' : 'default', boxShadow: canCreate && !btnP ? `0 3px 0 ${family.shadow}` : 'none', transform: btnP && canCreate ? 'translateY(3px)' : 'translateY(0)', transition: 'transform 80ms ease, box-shadow 80ms ease, background 280ms ease, color 280ms ease' }}>
          {canCreate ? 'Create Stamp' : 'Choose a Theme Pack'}
        </button>
      </div>
    </div>
  );
}
