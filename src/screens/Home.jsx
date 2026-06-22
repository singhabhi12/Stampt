import { useState } from 'react';
import { useApp, useIsDesktop } from '../state/AppContext.jsx';
import { T, inkById } from '../lib/stamp.js';
import PerfDivider from '../components/PerfDivider.jsx';
import BottomNav from '../components/BottomNav.jsx';
import MiniStamp from '../components/MiniStamp.jsx';
import { IconUser } from '../components/Icons.jsx';

const TODAY = new Date().toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' });

function AppHeader() {
  return (
    <div style={{ padding: '14px 20px 10px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
      <div>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 30, letterSpacing: '-0.025em', color: T.ink, lineHeight: 1 }}>Stampt</div>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: T.inkFaint, letterSpacing: '0.02em', marginTop: 3 }}>{TODAY}</div>
      </div>
      <div style={{ width: 36, height: 36, borderRadius: '50%', background: '#1C2B4A', display: 'flex', alignItems: 'center', justifyContent: 'center', cursor: 'pointer' }}>
        <IconUser stroke="#F7F2E9" width="20" height="20" />
      </div>
    </div>
  );
}

function CollectionCard({ collection, onOpen, desktop }) {
  const fam = inkById(collection.inkId);
  const [pressed, setPressed] = useState(false);

  if (desktop) {
    return (
      <div
        onClick={onOpen}
        onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
        style={{
          background: T.baseDeep, border: `1.5px solid ${T.border}`, borderRadius: 2,
          padding: 24, cursor: 'pointer',
          display: 'flex', flexDirection: 'column', gap: 16,
          boxShadow: '0 4px 14px rgba(28,24,16,0.08)',
          transform: pressed ? 'scale(0.98)' : 'scale(1)',
          transition: 'transform 80ms var(--ease-stamp)',
        }}
      >
        <div style={{ display: 'flex', gap: 6, alignItems: 'flex-start' }}>
          {collection.stamps.slice(0, 4).map((s, i) => {
            const sInk = inkById(s.inkId).color;
            return (
              <div key={s.id} style={{
                flex: 1, background: T.baseStamp, aspectRatio: '4/5', position: 'relative', overflow: 'hidden',
                marginTop: i % 2 === 1 ? 8 : 0,
                WebkitMask: 'radial-gradient(circle at 50% 0,transparent 3px,#000 3.5px) 5px 0/10px 7px repeat-x,radial-gradient(circle at 50% 100%,transparent 3px,#000 3.5px) 5px 100%/10px 7px repeat-x,radial-gradient(circle at 0 50%,transparent 3px,#000 3.5px) 0 5px/7px 10px repeat-y,radial-gradient(circle at 100% 50%,transparent 3px,#000 3.5px) 100% 5px/7px 10px repeat-y,linear-gradient(#000,#000) 3.5px 3.5px/calc(100% - 7px) calc(100% - 7px) no-repeat',
                mask: 'radial-gradient(circle at 50% 0,transparent 3px,#000 3.5px) 5px 0/10px 7px repeat-x,radial-gradient(circle at 50% 100%,transparent 3px,#000 3.5px) 5px 100%/10px 7px repeat-x,radial-gradient(circle at 0 50%,transparent 3px,#000 3.5px) 0 5px/7px 10px repeat-y,radial-gradient(circle at 100% 50%,transparent 3px,#000 3.5px) 100% 5px/7px 10px repeat-y,linear-gradient(#000,#000) 3.5px 3.5px/calc(100% - 7px) calc(100% - 7px) no-repeat',
              }}>
                <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(${45 + i * 30}deg,${sInk} 0,${sInk} .5px,transparent 0,transparent 8px)`, opacity: 0.18 }} />
              </div>
            );
          })}
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', marginBottom: 6 }}>
            <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 22, color: T.ink, letterSpacing: '-0.01em', lineHeight: 1.2 }}>{collection.title}</h2>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: T.inkFaint, letterSpacing: '0.08em', marginTop: 5 }}>{collection.stamps.length}</span>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
              <div style={{ width: 6, height: 6, background: fam.color, borderRadius: 1 }} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: T.inkFaint }}>{fam.label} · {collection.series}</span>
            </div>
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: T.inkFaint, letterSpacing: '0.06em' }}>{collection.date}</span>
          </div>
        </div>
        <div style={{ paddingTop: 12, borderTop: `1px solid ${T.border}`, display: 'flex', justifyContent: 'flex-end' }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.14em', color: T.inkMuted }}>Open Album →</span>
        </div>
      </div>
    );
  }

  return (
    <div
      onClick={onOpen}
      onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
      style={{ background: fam.color + '17', borderRadius: 3, overflow: 'hidden', cursor: 'pointer', transform: pressed ? 'scale(0.964)' : 'scale(1)', transition: 'transform 80ms var(--ease-stamp)', userSelect: 'none' }}
    >
      <div style={{ padding: '12px 12px 4px', display: 'flex', justifyContent: 'center' }}>
        <MiniStamp inkId={collection.inkId} series={collection.series} denom={collection.stamps[0]?.denom || '1'} date={collection.date} />
      </div>
      <div style={{ padding: '9px 12px 11px' }}>
        <div style={{ fontFamily: 'var(--font-display)', fontSize: 15, lineHeight: 1.25, letterSpacing: '-0.01em', color: T.ink, marginBottom: 6 }}>{collection.title}</div>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 9, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.20em', background: `${fam.color}18`, color: fam.color, border: `1px solid ${fam.color}2E`, borderRadius: 1, padding: '3px 7px' }}>{fam.label}</span>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: T.inkFaint }}>{collection.stamps.length} stamps</span>
        </div>
      </div>
    </div>
  );
}

function EmptyHome({ onCreate }) {
  const [pressed, setPressed] = useState(false);
  const ghostMask = [
    'radial-gradient(circle at 50% 0,transparent calc(5px - .5px),#000 5px) 8px 0/16px 10px repeat-x',
    'radial-gradient(circle at 50% 100%,transparent calc(5px - .5px),#000 5px) 8px 100%/16px 10px repeat-x',
    'radial-gradient(circle at 0 50%,transparent calc(5px - .5px),#000 5px) 0 8px/10px 16px repeat-y',
    'radial-gradient(circle at 100% 50%,transparent calc(5px - .5px),#000 5px) 100% 8px/10px 16px repeat-y',
    'linear-gradient(#000,#000) 5px 5px/calc(100% - 10px) calc(100% - 10px) no-repeat',
  ].join(', ');

  return (
    <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 36px 8px', gap: 28, textAlign: 'center' }}>
      <div style={{ width: 164, height: 208, background: 'rgba(28,24,16,0.055)', WebkitMask: ghostMask, mask: ghostMask, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 9, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(28,24,16,0.28)' }}>No stamps yet</span>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 28, lineHeight: 1.15, letterSpacing: '-0.02em', color: T.ink }}>Your first stamp<br />awaits.</h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, lineHeight: 1.68, color: T.inkMuted }}>Photograph something that caught your eye — a door, a plant, a dish. We'll turn it into a stamp.</p>
      </div>
      <button
        onClick={onCreate}
        onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
        style={{ width: '100%', maxWidth: 320, fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.10em', background: '#B5481E', color: T.base, border: '2px solid #B5481E', borderRadius: 2, padding: '15px 24px', lineHeight: 1, cursor: 'pointer', boxShadow: pressed ? 'none' : '0 3px 0 rgba(181,72,30,0.50)', transform: pressed ? 'translateY(3px)' : 'translateY(0)', transition: 'transform 80ms, box-shadow 80ms' }}
      >
        Create My First Stamp
      </button>
    </div>
  );
}

export default function Home() {
  const { collections, navigate, startCreate } = useApp();
  const desktop = useIsDesktop();
  const totalStamps = collections.reduce((n, c) => n + c.stamps.length, 0);

  if (desktop) {
    return (
      <div style={{ flex: 1, overflowY: 'auto', padding: '52px 64px 80px' }}>
        <div style={{ display: 'flex', alignItems: 'flex-end', justifyContent: 'space-between', marginBottom: 28 }}>
          <div>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.26em', color: T.inkFaint, display: 'block', marginBottom: 10 }}>Dashboard</span>
            <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 52, color: T.ink, letterSpacing: '-0.025em', lineHeight: 1 }}>Your Collections</h1>
          </div>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: T.inkFaint, letterSpacing: '0.08em' }}>{collections.length} collections · {totalStamps} stamps</span>
        </div>

        <PerfDivider height={18} />

        <div style={{ marginTop: 44 }}>
          {collections.length === 0 ? (
            <EmptyHome onCreate={startCreate} />
          ) : (
            <div className="grid-collections">
              {collections.map((c) => (
                <CollectionCard key={c.id} collection={c} desktop onOpen={() => navigate('album', { collectionId: c.id })} />
              ))}
            </div>
          )}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <AppHeader />
      <PerfDivider />

      {collections.length === 0 ? (
        <EmptyHome onCreate={startCreate} />
      ) : (
        <>
          <div style={{ padding: '10px 20px 12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexShrink: 0 }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.20em', color: T.inkFaint }}>My Collections</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 9.5, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.14em', background: 'rgba(28,24,16,0.06)', color: T.inkMuted, borderRadius: 1, padding: '3px 8px', border: '1px solid rgba(28,24,16,0.09)' }}>{collections.length}</span>
          </div>
          <div className="scroller grid-collections" style={{ flex: 1, overflowY: 'auto', padding: '0 16px 16px', alignContent: 'start' }}>
            {collections.map((c) => (
              <CollectionCard key={c.id} collection={c} onOpen={() => navigate('album', { collectionId: c.id })} />
            ))}
          </div>
        </>
      )}

      <BottomNav active="home" />
    </div>
  );
}
