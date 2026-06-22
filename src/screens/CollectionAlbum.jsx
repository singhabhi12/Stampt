import { useState } from 'react';
import { useApp, useIsDesktop } from '../state/AppContext.jsx';
import { T, THUMB, perfMask, inkById } from '../lib/stamp.js';
import PerfDivider from '../components/PerfDivider.jsx';
import BottomNav from '../components/BottomNav.jsx';
import StampThumb from '../components/StampThumb.jsx';
import MountCorners from '../components/MountCorners.jsx';
import { IconBack, IconMore, IconStar, IconPlus } from '../components/Icons.jsx';

const PAGE_BG = {
  background: T.baseStamp,
  backgroundImage: 'repeating-linear-gradient(to bottom, transparent 0, transparent 31px, rgba(28,24,16,0.032) 31px, rgba(28,24,16,0.032) 32px)',
};

function FeaturedSection({ collection, cover, ink, onChangeCover }) {
  return (
    <div style={{ padding: '18px 20px 0' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 13 }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 5, flexShrink: 0 }}>
          <IconStar filled color={ink} size={10} />
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 8.5, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.26em', color: ink, opacity: 0.7 }}>Cover Stamp</span>
        </div>
        <div style={{ flex: 1, height: 1, background: T.borderFaint }} />
        <button onClick={onChangeCover} style={{ flexShrink: 0, background: 'none', border: `1px solid ${T.borderFaint}`, borderRadius: 2, fontFamily: 'var(--font-body)', fontSize: 8, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.16em', color: T.inkFaint, padding: '4px 10px', cursor: 'pointer' }}>Change</button>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <div style={{ position: 'relative', width: 194, height: THUMB.LG.h + 28 }}>
          <MountCorners size={14} color={ink} thick={1.8} />
          <div style={{ position: 'absolute', left: '50%', top: 14, transform: 'translateX(-50%)' }}>
            <StampThumb stamp={cover} size="LG" seriesLabel={collection.series} />
          </div>
        </div>
      </div>
      <div style={{ textAlign: 'center', marginTop: 9, paddingBottom: 12 }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontStyle: 'italic', color: T.ink, letterSpacing: '-0.02em', lineHeight: 1.15 }}>{cover.subject}</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 7, letterSpacing: '0.18em', textTransform: 'uppercase', color: T.inkFaint, marginTop: 4, opacity: 0.72 }}>{cover.location} · {cover.year} · #{cover.serial}</div>
      </div>
    </div>
  );
}

function BrowseCell({ stamp, collection, onOpen }) {
  const [pressed, setPressed] = useState(false);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div onClick={onOpen} onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
        style={{ position: 'relative', height: THUMB.SM.h + 24, cursor: 'pointer', transform: pressed ? 'scale(0.97)' : 'scale(1)', transition: 'transform 80ms ease' }}>
        <MountCorners size={10} color={T.border} thick={1.4} />
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }}>
          <StampThumb stamp={stamp} size="SM" seriesLabel={collection.series} />
        </div>
      </div>
      <div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 6.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: T.inkFaint, opacity: 0.55, marginBottom: 2 }}>#{stamp.serial}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontStyle: 'italic', lineHeight: 1.25, color: T.ink }}>{stamp.subject}</div>
      </div>
    </div>
  );
}

function AddStampCell({ ink, onAdd }) {
  const [pressed, setPressed] = useState(false);
  const sz = THUMB.SM;
  const mask = perfMask(sz.pr, sz.pg);
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ position: 'relative', height: sz.h + 24 }}>
        <MountCorners size={10} color={`${ink}25`} thick={1.2} />
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)' }}>
          <button onClick={onAdd} onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
            style={{ background: 'none', border: 'none', cursor: 'pointer', padding: 0, transform: pressed ? 'scale(0.96)' : 'scale(1)', transition: 'transform 80ms ease' }}>
            <div style={{ position: 'relative', width: sz.w, height: sz.h }}>
              <div style={{ position: 'absolute', inset: 0, WebkitMask: mask, mask, background: pressed ? `${ink}14` : `${ink}07` }} />
              <svg width={sz.w} height={sz.h} style={{ position: 'absolute', inset: 0 }}>
                <rect x={sz.pr + 3} y={sz.pr + 3} width={sz.w - (sz.pr + 3) * 2} height={sz.h - (sz.pr + 3) * 2} fill="none" stroke={ink} strokeOpacity="0.24" strokeWidth="1" strokeDasharray="4 5" />
              </svg>
              <div style={{ position: 'absolute', inset: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
                <div style={{ width: 34, height: 34, borderRadius: '50%', background: `${ink}10`, border: `1px solid ${ink}28`, display: 'flex', alignItems: 'center', justifyContent: 'center', color: ink }}>
                  <IconPlus size={15} />
                </div>
                <div style={{ textAlign: 'center' }}>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: 8, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: ink, opacity: 0.52 }}>Add Stamp</div>
                  <div style={{ fontFamily: 'var(--font-mono)', fontSize: 6.5, letterSpacing: '0.08em', color: ink, opacity: 0.3, marginTop: 3 }}>Camera · Upload</div>
                </div>
              </div>
            </div>
          </button>
        </div>
      </div>
      <div style={{ height: 28 }} />
    </div>
  );
}

function SelectCell({ stamp, collection, isCover, onSelect, ink }) {
  const [pressed, setPressed] = useState(false);
  const mc = isCover ? ink : T.border;
  return (
    <div onClick={onSelect} onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
      style={{ display: 'flex', flexDirection: 'column', gap: 8, cursor: 'pointer', transform: pressed ? 'scale(0.97)' : 'scale(1)', transition: 'transform 80ms ease' }}>
      <div style={{ position: 'relative', height: THUMB.SM.h + 24 }}>
        <MountCorners size={10} color={mc} thick={isCover ? 2 : 1.4} />
        <div style={{ position: 'absolute', top: 3, right: 3, zIndex: 5, width: 20, height: 20, borderRadius: '50%', background: isCover ? ink : 'rgba(28,24,16,0.06)', border: `1.5px solid ${mc}`, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <IconStar filled={isCover} color={isCover ? T.baseStamp : T.border} size={9} />
        </div>
        <div style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%,-50%)', opacity: isCover ? 1 : 0.65 }}>
          <StampThumb stamp={stamp} size="SM" seriesLabel={collection.series} />
        </div>
      </div>
      <div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 6.5, letterSpacing: '0.14em', textTransform: 'uppercase', color: isCover ? ink : T.inkFaint, opacity: 0.65, marginBottom: 2 }}>#{stamp.serial}</div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontStyle: 'italic', lineHeight: 1.25, color: isCover ? T.ink : T.inkMuted }}>{stamp.subject}</div>
      </div>
    </div>
  );
}

function SheetRow({ label, color = T.ink, onPress }) {
  const [p, setP] = useState(false);
  return (
    <button onPointerDown={() => setP(true)} onPointerUp={() => { setP(false); onPress?.(); }} onPointerLeave={() => setP(false)}
      style={{ width: '100%', padding: '14px 20px', background: p ? T.baseDeep : 'none', border: 'none', textAlign: 'left', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 14, color, transition: 'background 80ms', display: 'block' }}>
      {label}
    </button>
  );
}

function ActionSheet({ collection, onClose, onSetCover }) {
  return (
    <div style={{ position: 'absolute', inset: 0, zIndex: 50, background: 'rgba(28,24,16,0.38)', display: 'flex', alignItems: 'flex-end' }} onClick={onClose}>
      <div style={{ width: '100%', background: T.base, borderRadius: '16px 16px 0 0', overflow: 'hidden' }} onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'center', padding: '10px 0 4px' }}><div style={{ width: 40, height: 4, borderRadius: 2, background: T.border }} /></div>
        <div style={{ padding: '8px 20px 14px', borderBottom: `1px solid ${T.borderFaint}` }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontStyle: 'italic', color: T.ink }}>{collection.title}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, letterSpacing: '0.16em', textTransform: 'uppercase', color: T.inkFaint, marginTop: 3 }}>{collection.series} · {collection.stamps.length} stamps</div>
        </div>
        <SheetRow label="Set Cover Stamp" onPress={onSetCover} />
        <SheetRow label="Rename Collection" onPress={onClose} />
        <SheetRow label="Share Collection" onPress={onClose} />
        <SheetRow label="Export All Stamps" onPress={onClose} />
        <div style={{ height: 1, background: T.borderFaint, margin: '4px 20px' }} />
        <SheetRow label="Delete Collection" color="#B5481E" onPress={onClose} />
        <div style={{ padding: '6px 20px 36px' }}>
          <button onClick={onClose} style={{ width: '100%', padding: '13px', background: 'rgba(28,24,16,0.05)', border: 'none', borderRadius: 2, cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 14, color: T.inkMuted }}>Cancel</button>
        </div>
      </div>
    </div>
  );
}

function AlbumBrowse({ collection, onOpenStamp, onOptions, onAdd }) {
  const ink = inkById(collection.inkId).color;
  const cover = collection.stamps.find((s) => s.id === collection.coverStampId) || collection.stamps[0];
  const grid = collection.stamps.filter((s) => s.id !== cover.id);
  const { goBack } = useApp();
  const desktop = useIsDesktop();

  if (desktop) {
    return (
      <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
        <div className="scroller" style={{ flex: 1, overflowY: 'auto', padding: '52px 64px 80px' }}>
          <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 0, paddingBottom: 24, borderBottom: `2px solid ${T.ink}` }}>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <button onClick={goBack} style={{ background: 'none', border: 'none', padding: 0, fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.20em', color: T.inkFaint, cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 5, alignSelf: 'flex-start' }}>
                <svg width="9" height="9" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M19 12H5M5 12l7-7M5 12l7 7" /></svg>Collections
              </button>
              <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 56, lineHeight: 1, letterSpacing: '-0.025em', color: T.ink }}>{collection.title}</h1>
              <div style={{ display: 'flex', alignItems: 'center', gap: 16, marginTop: 4 }}>
                <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500, color: T.inkFaint }}>{collection.series} · {collection.stamps.length} Stamps</span>
                <span style={{ display: 'inline-block', width: 4, height: 4, borderRadius: '50%', background: T.border }} />
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: T.inkFaint, letterSpacing: '0.06em' }}>{collection.date}</span>
              </div>
            </div>
          </div>

          <PerfDivider height={18} />

          <div style={{ marginTop: 44 }}>
            <div className="grid-stamps">
              {collection.stamps.map((s) => <BrowseCell key={s.id} stamp={s} collection={collection} onOpen={() => onOpenStamp(s.id)} />)}
              <AddStampCell ink={ink} onAdd={onAdd} />
            </div>
          </div>

          <div style={{ marginTop: 52, paddingTop: 24, borderTop: `1px solid ${T.border}`, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'rgba(28,24,16,0.20)', letterSpacing: '-0.01em' }}>Stampt</span>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: T.inkFaint, letterSpacing: '0.10em' }}>{collection.stamps.length} stamps · {collection.series} · {collection.date}</span>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ height: 52, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', borderBottom: `1px solid ${T.borderFaint}` }}>
        <button onClick={goBack} style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(28,24,16,0.06)', border: 'none', color: T.inkMuted, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconBack /></button>
        <div style={{ textAlign: 'center', flex: 1, padding: '0 12px' }}>
          <div style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontStyle: 'italic', color: T.ink, letterSpacing: '-0.02em', lineHeight: 1 }}>{collection.title}</div>
          <div style={{ fontFamily: 'var(--font-mono)', fontSize: 7.5, letterSpacing: '0.18em', textTransform: 'uppercase', color: T.inkFaint, marginTop: 3, opacity: 0.72 }}>{collection.series} · {collection.stamps.length} stamps</div>
        </div>
        <button onClick={onOptions} style={{ width: 36, height: 36, borderRadius: '50%', background: 'rgba(28,24,16,0.06)', border: 'none', color: T.inkMuted, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconMore /></button>
      </div>

      <PerfDivider />

      <div className="scroller" style={{ flex: 1, overflowY: 'auto', ...PAGE_BG }}>
        <FeaturedSection collection={collection} cover={cover} ink={ink} onChangeCover={onOptions} />
        <div style={{ margin: '0 20px', display: 'flex', alignItems: 'center', gap: 12, padding: '4px 0' }}>
          <div style={{ flex: 1, height: 1, background: T.borderFaint }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 6.5, letterSpacing: '0.22em', textTransform: 'uppercase', color: T.inkFaint, opacity: 0.48, whiteSpace: 'nowrap' }}>Page I · {collection.series}</span>
          <div style={{ flex: 1, height: 1, background: T.borderFaint }} />
        </div>
        <div className="grid-stamps" style={{ padding: '10px 20px 0' }}>
          {grid.map((s) => <BrowseCell key={s.id} stamp={s} collection={collection} onOpen={() => onOpenStamp(s.id)} />)}
          <AddStampCell ink={ink} onAdd={onAdd} />
        </div>
        <div style={{ padding: '16px 0 24px', textAlign: 'center' }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 7, letterSpacing: '0.22em', textTransform: 'uppercase', color: T.inkFaint, opacity: 0.36 }}>I · {collection.date} · {collection.stamps.length} / {collection.stamps.length}</span>
        </div>
      </div>

      <BottomNav active="stamps" />
    </div>
  );
}

function CoverSelection({ collection, onDone, onCancel }) {
  const ink = inkById(collection.inkId).color;
  const [selId, setSelId] = useState(collection.coverStampId);
  const changed = selId !== collection.coverStampId;
  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <div style={{ height: 52, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', borderBottom: `1px solid ${T.borderFaint}` }}>
        <button onClick={onCancel} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 14, color: T.inkFaint, padding: '4px 0' }}>Cancel</button>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: T.inkFaint }}>Choose Cover</span>
        <button onClick={() => onDone(selId)} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 500, color: changed ? ink : T.inkFaint, padding: '4px 0', transition: 'color 150ms' }}>Done</button>
      </div>
      <div style={{ padding: '10px 20px 11px', background: T.base, flexShrink: 0, borderBottom: `1px solid ${T.borderFaint}` }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 11.5, lineHeight: 1.5, color: T.inkFaint }}>Tap any stamp to set it as your collection cover.</span>
      </div>
      <PerfDivider />
      <div className="scroller" style={{ flex: 1, overflowY: 'auto', ...PAGE_BG }}>
        <div className="grid-stamps" style={{ padding: '14px 20px 28px' }}>
          {collection.stamps.map((s) => <SelectCell key={s.id} stamp={s} collection={collection} ink={ink} isCover={s.id === selId} onSelect={() => setSelId(s.id)} />)}
        </div>
      </div>
    </div>
  );
}

export default function CollectionAlbum({ collectionId }) {
  const { getCollection, navigate, setCover, startCreate } = useApp();
  const collection = getCollection(collectionId);
  const [mode, setMode] = useState('browse');

  if (!collection) return null;

  if (mode === 'cover-select') {
    return (
      <CoverSelection
        collection={collection}
        onDone={(id) => { setCover(collection.id, id); setMode('browse'); }}
        onCancel={() => setMode('browse')}
      />
    );
  }

  return (
    <div style={{ position: 'relative', height: '100%', display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
      <AlbumBrowse
        collection={collection}
        onOpenStamp={(stampId) => navigate('detail', { collectionId: collection.id, stampId })}
        onOptions={() => setMode((m) => (m === 'options' ? 'browse' : 'options'))}
        onAdd={startCreate}
      />
      {mode === 'options' && (
        <ActionSheet collection={collection} onClose={() => setMode('browse')} onSetCover={() => setMode('cover-select')} />
      )}
    </div>
  );
}
