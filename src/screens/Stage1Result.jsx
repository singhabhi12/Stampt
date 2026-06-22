import { useCallback, useEffect, useRef, useState } from 'react';
import { useApp, useIsDesktop } from '../state/AppContext.jsx';
import { T, inkById, hatchFor } from '../lib/stamp.js';
import { blobUrlToBase64, generateStage1 } from '../lib/api.js';
import PerfDivider from '../components/PerfDivider.jsx';
import { IconBack, IconRetry } from '../components/Icons.jsx';

const IMG_W = 240, IMG_H = Math.round(IMG_W * 4 / 3);

function CornerMarks({ color, size = 15, t = 1.5, off = -9 }) {
  const sides = [
    { top: off, left: off, borderTop: `${t}px solid ${color}`, borderLeft: `${t}px solid ${color}` },
    { top: off, right: off, borderTop: `${t}px solid ${color}`, borderRight: `${t}px solid ${color}` },
    { bottom: off, left: off, borderBottom: `${t}px solid ${color}`, borderLeft: `${t}px solid ${color}` },
    { bottom: off, right: off, borderBottom: `${t}px solid ${color}`, borderRight: `${t}px solid ${color}` },
  ];
  return sides.map((s, i) => <div key={i} style={{ position: 'absolute', width: size, height: size, ...s, pointerEvents: 'none', opacity: 0.45, zIndex: 5 }} />);
}

function Engraving({ family, photoUrl }) {
  const ink = family.color;
  const hatch = hatchFor(7);
  if (photoUrl) {
    return <img src={photoUrl} alt="" draggable="false" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '72% center', display: 'block', userSelect: 'none', filter: family.filter, transition: 'filter 320ms var(--ease-stamp)' }} />;
  }
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(${hatch.a1}deg,${ink} 0,${ink} .5px,transparent 0,transparent ${hatch.d}px),repeating-linear-gradient(${hatch.a2 ?? -hatch.a1}deg,${ink} 0,${ink} .5px,transparent 0,transparent ${hatch.d * 1.4}px)`, opacity: 0.22 }} />
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 42%, transparent 30%, ${ink}1A 100%)` }} />
    </>
  );
}

function EngravingPreview({ family, photoUrl, inkPlateUrl, processing, error }) {
  return (
    <div style={{ position: 'relative', display: 'inline-flex' }}>
      <CornerMarks color={T.inkFaint} />
      <div style={{ width: IMG_W, height: IMG_H, overflow: 'hidden', background: T.baseStamp, boxShadow: '0 5px 32px rgba(28,24,16,0.11), 0 1px 4px rgba(28,24,16,0.07)', position: 'relative', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
        {processing ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12 }}>
            <div style={{ width: 34, height: 34, borderRadius: '50%', border: `2.5px solid ${family.color}33`, borderTopColor: family.color, animation: 'spin 0.8s linear infinite' }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: T.inkFaint, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Generating...</span>
          </div>
        ) : error ? (
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, padding: 20, textAlign: 'center' }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#B5481E' }}>Generation failed</span>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, color: T.inkFaint, lineHeight: 1.4 }}>{error}</span>
          </div>
        ) : inkPlateUrl ? (
          <div style={{ position: 'absolute', inset: 0, animation: 'fadeUp 320ms var(--ease-stamp)' }}>
            <img src={inkPlateUrl} alt="ink plate" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />
          </div>
        ) : (
          <div style={{ position: 'absolute', inset: 0, animation: 'fadeUp 320ms var(--ease-stamp)' }}><Engraving family={family} photoUrl={photoUrl} /></div>
        )}
      </div>
    </div>
  );
}

function ActionButtons({ family, processing, onContinue, onBack, onRetry }) {
  const [confirmP, setConfirmP] = useState(false);
  const [changeP, setChangeP] = useState(false);
  const [retryP, setRetryP] = useState(false);

  return (
    <>
      <button onClick={() => !processing && onContinue()}
        onPointerDown={() => setConfirmP(true)} onPointerUp={() => setConfirmP(false)} onPointerLeave={() => setConfirmP(false)}
        style={{ display: 'block', width: '100%', height: 54, border: 'none', borderRadius: 2, background: family.color, color: T.base, fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.12em', cursor: processing ? 'default' : 'pointer', opacity: processing ? 0.5 : 1, boxShadow: confirmP || processing ? 'none' : `0 3px 0 ${family.shadow}`, transform: confirmP ? 'translateY(3px)' : 'translateY(0)', transition: 'transform 80ms ease, box-shadow 80ms ease, opacity 200ms', marginBottom: 10 }}>
        Continue to Framing
      </button>
      <button onClick={onBack}
        onPointerDown={() => setChangeP(true)} onPointerUp={() => setChangeP(false)} onPointerLeave={() => setChangeP(false)}
        style={{ display: 'block', width: '100%', height: 46, borderRadius: 2, background: changeP ? T.baseDeep : 'transparent', border: `1.5px solid ${T.border}`, color: T.inkMuted, fontFamily: 'var(--font-body)', fontSize: 13, letterSpacing: '0.02em', cursor: 'pointer', transition: 'background 80ms ease', marginBottom: 12 }}>
        Change Ink or Theme
      </button>
      <div style={{ display: 'flex', justifyContent: 'center' }}>
        <button onClick={onRetry}
          onPointerDown={() => setRetryP(true)} onPointerUp={() => setRetryP(false)} onPointerLeave={() => setRetryP(false)}
          style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 6, padding: '7px 12px', fontFamily: 'var(--font-body)', fontSize: 12, color: retryP ? T.inkMuted : T.inkFaint, letterSpacing: '0.02em', transition: 'color 80ms ease' }}>
          <IconRetry />Try again with same settings
        </button>
      </div>
    </>
  );
}

export default function Stage1Result() {
  const { draft, updateDraft, goBack, navigate } = useApp();
  const desktop = useIsDesktop();
  const family = inkById(draft.inkId);
  const [processing, setProcessing] = useState(!draft.inkPlateUrl);
  const [error, setError] = useState(null);
  const calledRef = useRef(false);

  const runGeneration = useCallback(async () => {
    setProcessing(true);
    setError(null);
    try {
      let photoData;
      if (draft.photoUrl) {
        photoData = await blobUrlToBase64(draft.photoUrl);
        updateDraft({ photoDataUrl: photoData });
      } else {
        photoData = draft.photoDataUrl;
      }
      if (!photoData) {
        setProcessing(false);
        return;
      }
      const inkPlateUrl = await generateStage1(photoData, draft.inkId);
      updateDraft({ inkPlateUrl });
    } catch (err) {
      console.error('Stage 1 generation failed:', err);
      setError(err.message);
    } finally {
      setProcessing(false);
    }
  }, [draft.photoUrl, draft.photoDataUrl, draft.inkId, updateDraft]);

  useEffect(() => {
    if (!calledRef.current && !draft.inkPlateUrl) {
      calledRef.current = true;
      if (draft.photoUrl || draft.photoDataUrl) {
        runGeneration();
      } else {
        setProcessing(false);
      }
    }
  }, []);

  const retry = () => {
    updateDraft({ inkPlateUrl: null });
    calledRef.current = false;
    runGeneration();
  };

  if (desktop) {
    return (
      <div style={{ flex: 1, display: 'flex', height: '100%', overflow: 'hidden' }}>
        <div style={{ width: '46%', borderRight: `1px solid ${T.borderFaint}`, background: T.baseDeep, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48, flexDirection: 'column', gap: 20 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 8 }}>
            <div style={{ width: 22, height: 1, background: T.border, opacity: 0.65 }} />
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: T.inkFaint, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.8 }}>{processing ? 'Engraving…' : 'No frame · No text'}</span>
            <div style={{ width: 22, height: 1, background: T.border, opacity: 0.65 }} />
          </div>
          <EngravingPreview family={family} photoUrl={draft.photoUrl} inkPlateUrl={draft.inkPlateUrl} processing={processing} error={error} />
          <div style={{ display: 'flex', alignItems: 'center', gap: 7, opacity: processing ? 0.4 : 1, transition: 'opacity 200ms' }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: family.color }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: family.color }}>{family.label} Ink</span>
          </div>
        </div>
        <div style={{ flex: 1, padding: '48px 52px', overflowY: 'auto', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 40, color: T.ink, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 8 }}>
            {processing ? 'Creating engraving…' : error ? 'Something went wrong.' : 'Engraving ready.'}
          </h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: T.inkFaint, lineHeight: 1.55, marginBottom: 40 }}>
            {processing ? `AI is transforming your photo into a ${family.label.toLowerCase()} ink engraving.` : error ? 'The AI could not process your image. Try again or go back to change your photo.' : 'Your photo has been transformed into a single-ink engraving. Continue to add a frame and labels.'}
          </p>
          <ActionButtons family={family} processing={processing} onContinue={() => navigate('final')} onBack={goBack} onRetry={retry} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: T.base }}>
      <div style={{ height: 44, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', borderBottom: `1px solid ${T.borderFaint}` }}>
        <button onClick={goBack} style={{ width: 36, height: 36, border: 'none', borderRadius: '50%', background: 'rgba(28,24,16,0.06)', color: T.inkMuted, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconBack /></button>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: T.inkFaint }}>Engraving Preview</span>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, color: T.inkFaint, letterSpacing: '0.10em', background: T.baseDeep, border: `1px solid ${T.borderFaint}`, padding: '4px 9px', borderRadius: 2 }}>1 / 2</div>
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', padding: '0 24px' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 18 }}>
          <div style={{ width: 22, height: 1, background: T.border, opacity: 0.65 }} />
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: T.inkFaint, letterSpacing: '0.18em', textTransform: 'uppercase', opacity: 0.8 }}>{processing ? 'Engraving…' : 'No frame · No text'}</span>
          <div style={{ width: 22, height: 1, background: T.border, opacity: 0.65 }} />
        </div>

        <EngravingPreview family={family} photoUrl={draft.photoUrl} inkPlateUrl={draft.inkPlateUrl} processing={processing} error={error} />

        <div style={{ marginTop: 17, display: 'flex', alignItems: 'center', gap: 7, opacity: processing ? 0.4 : 1, transition: 'opacity 200ms' }}>
          <div style={{ width: 7, height: 7, borderRadius: '50%', background: family.color }} />
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: family.color }}>{family.label} Ink</span>
        </div>
      </div>

      <PerfDivider />

      <div style={{ flexShrink: 0, padding: '17px 24px 38px' }}>
        <p style={{ fontFamily: 'var(--font-display)', fontSize: 15, fontStyle: 'italic', lineHeight: 1.38, color: T.inkMuted, letterSpacing: '-0.005em', marginBottom: 14 }}>How does the engraving look?</p>
        <ActionButtons family={family} processing={processing} onContinue={() => navigate('final')} onBack={goBack} onRetry={retry} />
      </div>
    </div>
  );
}
