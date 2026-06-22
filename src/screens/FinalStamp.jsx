import { useCallback, useEffect, useRef, useState } from 'react';
import { useApp, useIsDesktop } from '../state/AppContext.jsx';
import { T, inkById, themeById } from '../lib/stamp.js';
import { generateStage2 } from '../lib/api.js';
import PerfDivider from '../components/PerfDivider.jsx';
import Stamp from '../components/Stamp.jsx';
import { IconBack } from '../components/Icons.jsx';

function SectionLabel({ children }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span style={{ fontFamily: 'var(--font-body)', fontSize: 9.5, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.24em', color: T.inkFaint, whiteSpace: 'nowrap' }}>{children}</span>
      <div style={{ flex: 1, height: 1, background: T.borderFaint }} />
    </div>
  );
}

function LabelField({ label, value, onChange, serif, mono, placeholder }) {
  const [focused, setFocused] = useState(false);
  const family = serif ? 'var(--font-display)' : mono ? 'var(--font-mono)' : 'var(--font-body)';
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
      <label style={{ fontFamily: 'var(--font-body)', fontSize: 9, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.24em', color: T.inkFaint }}>{label}</label>
      <input
        type="text" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ background: 'none', border: 'none', borderBottom: `1px solid ${focused ? T.border : T.borderFaint}`, padding: '5px 0 8px', width: '100%', fontFamily: family, fontStyle: serif ? 'italic' : 'normal', fontSize: serif ? 17 : mono ? 14 : 15, color: T.ink, letterSpacing: serif ? '-0.01em' : mono ? '0.02em' : '0', transition: 'border-color 150ms ease', borderRadius: 0, WebkitAppearance: 'none', appearance: 'none', boxSizing: 'border-box' }}
      />
    </div>
  );
}

function LabelForm({ label, setField }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 17 }}>
      <LabelField label="Subject" value={label.subject} onChange={setField('subject')} serif placeholder="What's pictured" />
      <LabelField label="Series" value={label.series} onChange={setField('series')} mono placeholder="Series name" />
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 96px', gap: 16 }}>
        <LabelField label="Location" value={label.location} onChange={setField('location')} placeholder="City, Country" />
        <LabelField label="Year" value={label.year} onChange={setField('year')} mono placeholder="2026" />
      </div>
    </div>
  );
}

function SaveActions({ ink, family, saved, onSave, onBack }) {
  const [saveP, setSaveP] = useState(false);
  const [themeP, setThemeP] = useState(false);

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
      {saved ? (
        <div style={{ height: 54, borderRadius: 2, background: `${ink}14`, border: `1.5px solid ${ink}38`, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10 }}>
          <svg width="19" height="14" viewBox="0 0 19 14" fill="none"><polyline points="1.5 7 7 12.5 17.5 1.5" stroke={ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.12em', color: ink }}>Saved to Collection</span>
        </div>
      ) : (
        <button onClick={onSave}
          onPointerDown={() => setSaveP(true)} onPointerUp={() => setSaveP(false)} onPointerLeave={() => setSaveP(false)}
          style={{ height: 54, width: '100%', border: 'none', borderRadius: 2, background: ink, color: T.base, fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.12em', cursor: 'pointer', boxShadow: saveP ? 'none' : `0 3px 0 ${family.shadow}`, transform: saveP ? 'translateY(3px)' : 'translateY(0)', transition: 'transform 80ms ease, box-shadow 80ms ease' }}>
          Save to Collection
        </button>
      )}
      <button onClick={onBack}
        onPointerDown={() => setThemeP(true)} onPointerUp={() => setThemeP(false)} onPointerLeave={() => setThemeP(false)}
        style={{ height: 46, width: '100%', borderRadius: 2, background: themeP ? T.baseDeep : 'transparent', border: `1.5px solid ${T.border}`, color: T.inkMuted, fontFamily: 'var(--font-body)', fontSize: 13, letterSpacing: '0.02em', cursor: 'pointer', transition: 'background 80ms ease' }}>
        ← Try a Different Theme
      </button>
    </div>
  );
}

function GeneratingOverlay({ ink }) {
  return (
    <div style={{ width: 208, height: 333, background: T.baseStamp, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 16, borderRadius: 2, boxShadow: 'var(--shadow-stamp)' }}>
      <div style={{ width: 34, height: 34, borderRadius: '50%', border: `2.5px solid ${ink}33`, borderTopColor: ink, animation: 'spin 0.8s linear infinite' }} />
      <div style={{ textAlign: 'center' }}>
        <div style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, color: T.inkMuted, marginBottom: 4 }}>Compositing your stamp</div>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8, color: T.inkFaint, letterSpacing: '0.14em', textTransform: 'uppercase' }}>Adding frame, borders & typography</div>
      </div>
    </div>
  );
}

function ErrorDisplay({ error, onRetry }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, padding: 20, textAlign: 'center' }}>
      <span style={{ fontFamily: 'var(--font-body)', fontSize: 12, color: '#B5481E' }}>Stamp generation failed</span>
      <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, color: T.inkFaint, lineHeight: 1.4, maxWidth: 260 }}>{error}</span>
      <button onClick={onRetry} style={{ background: 'none', border: `1px solid ${T.border}`, borderRadius: 2, padding: '8px 20px', fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.10em', color: T.inkMuted, cursor: 'pointer', marginTop: 4 }}>
        Retry
      </button>
    </div>
  );
}

export default function FinalStamp() {
  const { draft, updateDraft, goBack, reset, saveStamp } = useApp();
  const desktop = useIsDesktop();
  const family = inkById(draft.inkId);
  const theme = themeById(draft.themeId) || themeById('japanese');
  const ink = family.color;

  const [label, setLabel] = useState({
    subject: draft.label.subject || '',
    series: draft.label.series || `${theme.series} · Vol. I`,
    location: draft.label.location || '',
    year: draft.label.year || '2026',
  });
  const [saved, setSaved] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [genError, setGenError] = useState(null);
  const calledRef = useRef(false);

  const runStage2 = useCallback(async () => {
    if (!draft.inkPlateUrl) return;
    setGenerating(true);
    setGenError(null);
    try {
      const finalStampUrl = await generateStage2(
        draft.inkPlateUrl,
        draft.themeId || 'japanese',
        { subject: label.subject, series: label.series, location: label.location, year: label.year, value: '50' },
      );
      updateDraft({ finalStampUrl });
    } catch (err) {
      console.error('Stage 2 generation failed:', err);
      setGenError(err.message);
    } finally {
      setGenerating(false);
    }
  }, [draft.inkPlateUrl, draft.themeId, label, updateDraft]);

  useEffect(() => {
    if (!calledRef.current && draft.inkPlateUrl && !draft.finalStampUrl) {
      calledRef.current = true;
      runStage2();
    }
  }, []);

  const setField = (k) => (v) => setLabel((l) => ({ ...l, [k]: v }));

  const handleSave = () => {
    saveStamp(null);
    setSaved(true);
    setTimeout(() => reset('home'), 1700);
  };

  const stampDisplay = generating ? (
    <GeneratingOverlay ink={ink} />
  ) : genError ? (
    <ErrorDisplay error={genError} onRetry={runStage2} />
  ) : (
    <Stamp
      inkId={draft.inkId}
      themeId={draft.themeId || 'japanese'}
      label={label}
      photoUrl={draft.photoUrl}
      inkPlateUrl={draft.inkPlateUrl}
      finalStampUrl={draft.finalStampUrl}
      seed={3}
      postmarkDate={`${label.year}`}
    />
  );

  if (desktop) {
    return (
      <div style={{ flex: 1, display: 'flex', height: '100%', overflow: 'hidden' }}>
        <div style={{ width: '44%', borderRight: `1px solid ${T.borderFaint}`, background: T.baseDeep, display: 'flex', alignItems: 'center', justifyContent: 'center', padding: 48, overflowY: 'auto' }}>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
            {stampDisplay}
            <div style={{ display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap', justifyContent: 'center' }}>
              <div style={{ width: 7, height: 7, borderRadius: '50%', background: ink, flexShrink: 0 }} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.18em', color: ink }}>{family.label}</span>
              <div style={{ width: 1, height: 11, background: T.border, opacity: 0.55 }} />
              <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.02em', color: T.inkFaint }}>{theme.name}</span>
            </div>
            {generating && (
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: T.inkFaint, letterSpacing: '0.08em' }}>AI is compositing your stamp...</span>
            )}
          </div>
        </div>
        <div style={{ flex: 1, padding: '48px 52px', overflowY: 'auto', display: 'flex', flexDirection: 'column' }}>
          <h2 style={{ fontFamily: 'var(--font-display)', fontSize: 36, color: T.ink, letterSpacing: '-0.02em', marginBottom: 8 }}>Label Your Stamp</h2>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: T.inkFaint, marginBottom: 28, lineHeight: 1.55 }}>Fill in the details below. {draft.finalStampUrl ? 'Your stamp has been generated.' : 'Your stamp is being composed by AI.'}</p>
          <LabelForm label={label} setField={setField} />
          {draft.finalStampUrl && !generating && (
            <button onClick={runStage2} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 11, color: T.inkFaint, letterSpacing: '0.02em', padding: '12px 0', alignSelf: 'flex-start', marginTop: 8 }}>
              Re-generate with updated labels →
            </button>
          )}
          <div style={{ marginTop: 'auto', paddingTop: 32 }}>
            <SaveActions ink={ink} family={family} saved={saved} onSave={handleSave} onBack={goBack} />
          </div>
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: T.base, position: 'relative' }}>
      <div style={{ height: 44, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px', borderBottom: `1px solid ${T.borderFaint}` }}>
        <button onClick={goBack} style={{ width: 36, height: 36, border: 'none', borderRadius: '50%', background: 'rgba(28,24,16,0.06)', color: T.inkMuted, cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconBack /></button>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: T.inkFaint }}>Your Stamp</span>
        <div style={{ fontFamily: 'var(--font-mono)', fontSize: 8.5, color: T.inkFaint, letterSpacing: '0.10em', background: T.baseDeep, border: `1px solid ${T.borderFaint}`, padding: '4px 9px', borderRadius: 2 }}>2 / 2</div>
      </div>

      <div className="scroller" style={{ flex: 1, overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', padding: '20px 24px 14px' }}>
          {stampDisplay}
          <div style={{ marginTop: 18, display: 'flex', alignItems: 'center', gap: 9, flexWrap: 'wrap', justifyContent: 'center' }}>
            <div style={{ width: 7, height: 7, borderRadius: '50%', background: ink, flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.18em', color: ink }}>{family.label}</span>
            <div style={{ width: 1, height: 11, background: T.border, opacity: 0.55 }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, letterSpacing: '0.02em', color: T.inkFaint }}>{theme.name}</span>
          </div>
        </div>

        <PerfDivider />

        <div style={{ padding: '18px 24px 22px' }}>
          <SectionLabel>Label</SectionLabel>
          <p style={{ fontFamily: 'var(--font-display)', fontSize: 12, fontStyle: 'italic', lineHeight: 1.5, color: T.inkFaint, marginTop: 9 }}>
            {draft.finalStampUrl ? 'Your stamp is ready. Edit labels and re-generate if needed.' : 'Fill in the details while your stamp generates.'}
          </p>
          <div style={{ marginTop: 18 }}>
            <LabelForm label={label} setField={setField} />
          </div>
          {draft.finalStampUrl && !generating && (
            <button onClick={runStage2} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 11, color: T.inkFaint, letterSpacing: '0.02em', padding: '12px 0', marginTop: 8 }}>
              Re-generate with updated labels →
            </button>
          )}
        </div>
        <div style={{ height: 18 }} />
      </div>

      <div style={{ position: 'absolute', left: 0, right: 0, bottom: 200, height: 40, background: `linear-gradient(to top, ${T.base} 0%, transparent 100%)`, pointerEvents: 'none', zIndex: 5 }} />

      <div style={{ flexShrink: 0, padding: '13px 24px 38px', background: T.base, borderTop: `1px solid ${T.borderFaint}`, position: 'relative', zIndex: 10 }}>
        <SaveActions ink={ink} family={family} saved={saved} onSave={handleSave} onBack={goBack} />
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
          <span style={{ fontFamily: 'var(--font-body)', fontSize: 9.5, color: T.inkFaint, opacity: 0.62, letterSpacing: '0.01em', lineHeight: 1.4, maxWidth: 168 }}>Your photo &amp; engraving are always preserved.</span>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0', fontFamily: 'var(--font-body)', fontSize: 12, color: T.inkFaint, letterSpacing: '0.02em' }}>Share</button>
            <div style={{ width: 1, height: 11, background: T.border, opacity: 0.55 }} />
            <button style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0', fontFamily: 'var(--font-body)', fontSize: 12, color: T.inkFaint, letterSpacing: '0.02em' }}>Export</button>
          </div>
        </div>
      </div>
    </div>
  );
}
