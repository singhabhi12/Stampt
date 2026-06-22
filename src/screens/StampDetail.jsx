import { useState } from 'react';
import { useApp, useIsDesktop } from '../state/AppContext.jsx';
import { T, STAMP, inkById, themeById } from '../lib/stamp.js';
import PerfDivider from '../components/PerfDivider.jsx';
import Stamp from '../components/Stamp.jsx';
import MountCorners from '../components/MountCorners.jsx';
import { IconBack, IconShareNav, IconDownload, IconMapPin, IconCalendar, IconThemePack, IconCollection, IconHash } from '../components/Icons.jsx';

const FM = 18;
const FRAME_W = STAMP.W + FM * 2;
const FRAME_H = STAMP.H + FM * 2;

function MetaRow({ icon, label, value, valueStyle, actionLabel, onAction }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 13, padding: '10px 0', borderBottom: `1px solid ${T.borderFaint}` }}>
      <div style={{ width: 32, height: 32, borderRadius: 2, background: T.baseDeep, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: T.inkFaint }}>{icon}</div>
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 8.5, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: T.inkFaint, opacity: 0.75 }}>{label}</span>
        <span style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontStyle: 'italic', lineHeight: 1.2, color: T.ink, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap', ...valueStyle }}>{value}</span>
      </div>
      {actionLabel && <button onClick={onAction} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 11, color: T.inkFaint, opacity: 0.55, flexShrink: 0, padding: '4px 0', letterSpacing: '0.02em' }}>{actionLabel}</button>}
    </div>
  );
}

function ExportSheet({ family, stamp, onClose }) {
  const ink = family.color;
  const [saved, setSaved] = useState(false);
  const [pressed, setPressed] = useState(null);

  const save = () => { setSaved(true); setTimeout(() => { setSaved(false); onClose(); }, 2000); };

  const Row = ({ id, label, sub, onTap, icon }) => {
    const isP = pressed === id;
    return (
      <button onPointerDown={() => setPressed(id)} onPointerUp={() => { setPressed(null); onTap?.(); }} onPointerLeave={() => setPressed(null)}
        style={{ width: '100%', padding: '11px 20px', background: isP ? T.baseDeep : 'transparent', border: 'none', textAlign: 'left', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 14, transition: 'background 80ms' }}>
        <div style={{ width: 36, height: 36, borderRadius: 2, background: T.baseDeep, border: `1px solid ${T.borderFaint}`, display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0, color: T.inkMuted }}>{icon}</div>
        <div style={{ flex: 1 }}>
          <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: T.ink, lineHeight: 1.3 }}>{label}</div>
          {sub && <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, letterSpacing: '0.10em', color: T.inkFaint, opacity: 0.6, marginTop: 3 }}>{sub}</div>}
        </div>
      </button>
    );
  };

  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 50, background: 'rgba(28,24,16,0.38)', display: 'flex', alignItems: 'flex-end' }} onClick={onClose}>
      <div style={{ width: '100%', background: T.base, borderRadius: '16px 16px 0 0', overflow: 'hidden' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 5px' }}><div style={{ width: 40, height: 4, borderRadius: 2, background: T.border }} /></div>
        <div style={{ padding: '5px 20px 14px', borderBottom: `1px solid ${T.borderFaint}` }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontStyle: 'italic', color: T.ink }}>{stamp.subject}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, letterSpacing: '0.16em', textTransform: 'uppercase', color: T.inkFaint, marginTop: 3 }}>{family.label} · {stamp.series} · #{stamp.serial}</div>
        </div>
        {saved ? (
          <div style={{ padding: 20, display: 'flex', alignItems: 'center', gap: 13 }}>
            <div style={{ width: 36, height: 36, borderRadius: 2, background: `${ink}14`, border: `1px solid ${ink}30`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <svg width="18" height="13" viewBox="0 0 18 13" fill="none"><polyline points="1.5,6.5 6.5,11.5 16.5,1.5" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </div>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: ink }}>Saved to Camera Roll</span>
          </div>
        ) : (
          <>
            <Row id="photos" label="Save to Camera Roll" onTap={save} icon={<IconDownload />} />
            <Row id="share" label="Share Image…" icon={<IconShareNav width="14" height="16" />} />
            <Row id="copy" label="Copy Image" icon={<IconHash />} />
            <div style={{ height: 1, background: T.borderFaint, margin: '3px 20px' }} />
            <Row id="export" label="Export Full Resolution" sub="2048 × 3277 · PNG · ~4.2 MB" onTap={save} icon={<IconDownload />} />
          </>
        )}
        <div style={{ padding: '8px 20px 36px' }}>
          <button onClick={onClose} style={{ width: '100%', padding: 13, background: 'rgba(28,24,16,0.05)', border: 'none', borderRadius: 2, cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 14, color: T.inkMuted }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

function DetailMeta({ stamp, collection, family, theme, ink, onBack }) {
  return (
    <div style={{ marginTop: 6 }}>
      <MetaRow icon={<IconMapPin />} label="Location" value={stamp.location} />
      <MetaRow icon={<IconCalendar />} label="Date" value={`${collection.date}`} />
      <MetaRow icon={<IconThemePack />} label="Theme Pack" value={theme.name} />
      <MetaRow icon={<IconCollection />} label="Collection" value={collection.title} actionLabel="View →" onAction={onBack} />
      <MetaRow icon={<IconHash />} label="Serial" value={`#${stamp.serial}`} valueStyle={{ fontFamily: 'var(--font-mono)', fontStyle: 'normal', fontSize: 14, letterSpacing: '0.06em' }} />
    </div>
  );
}

export default function StampDetail({ collectionId, stampId }) {
  const { getCollection, goBack, navigate } = useApp();
  const desktop = useIsDesktop();
  const collection = getCollection(collectionId);
  const stamp = collection?.stamps.find((s) => s.id === stampId);
  const [sheet, setSheet] = useState(false);
  const [expP, setExpP] = useState(false);

  if (!collection || !stamp) return null;

  const family = inkById(stamp.inkId);
  const ink = family.color;
  const theme = themeById(stamp.themeId) || themeById('japanese');
  const label = { subject: stamp.subject, series: stamp.series, location: stamp.location, year: stamp.year };

  if (desktop) {
    return (
      <div style={{ flex: 1, display: 'flex', height: '100%', overflow: 'hidden', position: 'relative' }}>
        <div style={{ width: '44%', borderRight: `1px solid ${T.borderFaint}`, background: T.baseDeep, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: '52px 48px', flexDirection: 'column', gap: 24, overflowY: 'auto' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, alignSelf: 'flex-start', flexWrap: 'wrap' }}>
            <button onClick={() => navigate('home')} style={{ background: 'none', border: 'none', padding: 0, fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.20em', color: T.inkFaint, cursor: 'pointer' }}>Collections</button>
            <span style={{ color: T.border, fontSize: 9 }}>→</span>
            <button onClick={goBack} style={{ background: 'none', border: 'none', padding: 0, fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.20em', color: T.inkFaint, cursor: 'pointer' }}>{collection.title}</button>
            <span style={{ color: T.border, fontSize: 9 }}>→</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.20em', color: T.inkMuted }}>{stamp.subject}</span>
          </div>

          <div style={{ position: 'relative', width: FRAME_W, height: FRAME_H }}>
            <MountCorners size={14} color={`${ink}50`} thick={1.6} />
            <div style={{ position: 'absolute', left: '50%', top: FM, transform: 'translateX(-50%)' }}>
              <Stamp inkId={stamp.inkId} themeId={stamp.themeId} label={label} photoUrl={stamp.photoUrl} seed={stamp.id} postmarkDate={`${stamp.year}`} />
            </div>
          </div>
        </div>

        <div style={{ flex: 1, padding: '52px 56px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 48, color: T.ink, letterSpacing: '-0.025em', lineHeight: 1, marginBottom: 6 }}>{stamp.subject}</h1>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: T.inkFaint, letterSpacing: '0.06em', display: 'block', marginBottom: 32 }}>{collection.series} · #{stamp.serial}</span>

          <div style={{ display: 'flex', flexDirection: 'column', borderTop: `1px solid ${T.borderFaint}`, marginBottom: 32 }}>
            {[
              { label: 'Ink Family', value: <><div style={{ width: 8, height: 8, background: ink, borderRadius: 1 }} /><span style={{ fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, color: ink }}>{family.label}</span></> },
              { label: 'Series', value: <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: T.inkMuted }}>{stamp.series || collection.series}</span> },
              { label: 'Collection', value: <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: T.inkMuted }}>{collection.title}</span> },
              { label: 'Location', value: <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: T.inkMuted }}>{stamp.location}</span> },
              { label: 'Date', value: <span style={{ fontFamily: 'var(--font-mono)', fontSize: 13, color: T.inkMuted, letterSpacing: '0.06em' }}>{collection.date}</span> },
            ].map((row, i) => (
              <div key={i} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', padding: '12px 0', borderBottom: `1px solid ${T.borderFaint}` }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.18em', color: T.inkFaint }}>{row.label}</span>
                <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>{row.value}</div>
              </div>
            ))}
          </div>

          <div style={{ marginTop: 'auto', display: 'flex', gap: 12 }}>
            <button onClick={() => setSheet(true)}
              style={{ flex: 1, background: 'rgba(28,24,16,0.06)', color: T.inkMuted, border: `1.5px solid ${T.border}`, borderRadius: 2, padding: '15px 20px', fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.12em', cursor: 'pointer' }}>
              Share
            </button>
            <button onClick={() => setSheet(true)}
              onPointerDown={() => setExpP(true)} onPointerUp={() => setExpP(false)} onPointerLeave={() => setExpP(false)}
              style={{ flex: 2, background: ink, color: T.base, border: 'none', borderRadius: 2, padding: '15px 20px', fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.12em', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: expP ? 'none' : `0 3px 0 ${family.shadow}`, transform: expP ? 'translateY(3px)' : 'translateY(0)', transition: 'transform 80ms ease, box-shadow 80ms ease' }}>
              <IconDownload color={T.base} />Export Stamp
            </button>
          </div>
        </div>

        {sheet && <ExportSheet family={family} stamp={stamp} onClose={() => setSheet(false)} />}
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: T.base, position: 'relative' }}>
      <div style={{ height: 44, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', borderBottom: `1px solid ${T.borderFaint}` }}>
        <button onClick={goBack} style={{ width: 36, height: 36, border: 'none', borderRadius: '50%', background: 'rgba(28,24,16,0.06)', color: T.inkMuted, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconBack /></button>
        <div style={{ textAlign: 'center', flex: 1, padding: '0 12px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontStyle: 'italic', color: T.ink, letterSpacing: '-0.02em', lineHeight: 1 }}>{stamp.subject}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 7.5, letterSpacing: '0.18em', textTransform: 'uppercase', color: T.inkFaint, marginTop: 3, opacity: 0.72 }}>#{stamp.serial}</div>
        </div>
        <button onClick={() => setSheet(true)} style={{ width: 36, height: 36, border: 'none', borderRadius: '50%', background: 'rgba(28,24,16,0.06)', color: T.inkMuted, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconShareNav /></button>
      </div>

      <PerfDivider />

      <div className="scroller" style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '26px 24px 22px' }}>
          <div style={{ position: 'relative', width: FRAME_W, height: FRAME_H }}>
            <MountCorners size={14} color={`${ink}50`} thick={1.6} />
            <div style={{ position: 'absolute', left: '50%', top: FM, transform: 'translateX(-50%)' }}>
              <Stamp inkId={stamp.inkId} themeId={stamp.themeId} label={label} photoUrl={stamp.photoUrl} seed={stamp.id} postmarkDate={`${stamp.year}`} />
            </div>
          </div>
          <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap', justifyContent: 'center' }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: ink, flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.18em', color: ink }}>{family.label}</span>
            <div style={{ width: 1, height: 11, background: T.border, opacity: 0.55 }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.02em', color: T.inkFaint }}>{theme.name}</span>
          </div>
        </div>

        <PerfDivider />

        <div style={{ padding: '15px 20px 10px' }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 9, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.26em', color: T.inkFaint, opacity: 0.7 }}>Details</span>
          <DetailMeta stamp={stamp} collection={collection} family={family} theme={theme} ink={ink} onBack={goBack} />
        </div>
        <div style={{ height: 24 }} />
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 145, height: 40, background: `linear-gradient(to top, ${T.base}, transparent)`, pointerEvents: 'none', zIndex: 5 }} />

      <div style={{ flexShrink: 0, padding: '12px 20px 36px', background: T.base, borderTop: `1px solid ${T.borderFaint}`, position: 'relative', zIndex: 10 }}>
        <button onClick={() => setSheet(true)}
          onPointerDown={() => setExpP(true)} onPointerUp={() => setExpP(false)} onPointerLeave={() => setExpP(false)}
          style={{ width: '100%', height: 50, border: 'none', borderRadius: 2, background: ink, color: T.base, fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.12em', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, boxShadow: expP ? 'none' : `0 3px 0 ${family.shadow}`, transform: expP ? 'translateY(3px)' : 'translateY(0)', transition: 'transform 80ms ease, box-shadow 80ms ease' }}>
          <IconDownload color={T.base} />Export Stamp
        </button>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 18, marginTop: 10 }}>
          <button onClick={() => setSheet(true)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 12, color: T.inkFaint, letterSpacing: '0.02em', padding: '4px 0' }}>Share Image</button>
          <div style={{ width: 1, height: 11, background: T.border, opacity: 0.55 }} />
          <button style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 12, color: T.inkFaint, letterSpacing: '0.02em', padding: '4px 0' }}>Copy Image</button>
        </div>
        <div style={{ textAlign: 'center', marginTop: 8 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, letterSpacing: '0.12em', color: T.inkFaint, opacity: 0.42 }}>2048 × 3277 · PNG · Full Resolution</span>
        </div>
      </div>

      {sheet && <ExportSheet family={family} stamp={stamp} onClose={() => setSheet(false)} />}
    </div>
  );
}
