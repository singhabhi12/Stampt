import { T, STAMP, perfMask, inkById, hatchFor } from '@/lib/stamp';
import { JapaneseFrame, PassportFrame, Postmark } from '@/components/StampFrames';

const S = STAMP;
const mask = perfMask(S.PR, S.PG);

function Engraving({ ink, photoUrl, inkPlateUrl, hatch, family }) {
  if (inkPlateUrl) {
    return (
      <img
        src={inkPlateUrl} alt="" draggable="false"
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: 'center', display: 'block', userSelect: 'none' }}
      />
    );
  }
  if (photoUrl) {
    return (
      <img
        src={photoUrl} alt="" draggable="false"
        style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: '72% center', display: 'block', userSelect: 'none', filter: family.filter, transition: 'filter 350ms var(--ease-stamp)' }}
      />
    );
  }
  return (
    <>
      <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(${hatch.a1}deg, ${ink} 0, ${ink} 0.5px, transparent 0, transparent ${hatch.d}px)`, opacity: 0.2 }} />
      {hatch.a2 !== null && (
        <div style={{ position: 'absolute', inset: 0, backgroundImage: `repeating-linear-gradient(${hatch.a2}deg, ${ink} 0, ${ink} 0.5px, transparent 0, transparent ${hatch.d * 1.5}px)`, opacity: 0.1 }} />
      )}
      <div style={{ position: 'absolute', inset: 0, background: `radial-gradient(ellipse at 50% 42%, transparent 28%, ${ink}18 100%)` }} />
    </>
  );
}

export default function Stamp({ inkId, themeId, label, photoUrl, inkPlateUrl, finalStampUrl, seed = 0, postmarkDate }) {
  const family = inkById(inkId);
  const ink = family.color;
  const isJapanese = themeId === 'japanese';
  const hatch = hatchFor(seed);

  if (finalStampUrl) {
    return (
      <div style={{ position: 'relative', display: 'inline-block' }}>
        <div style={{ filter: `drop-shadow(3px 10px 32px ${family.shadow}) drop-shadow(0 2px 6px rgba(28,24,16,0.10))` }}>
          <img src={finalStampUrl} alt="stamp" style={{ width: S.W, height: 'auto', display: 'block', borderRadius: 2 }} />
        </div>
      </div>
    );
  }

  return (
    <div style={{ position: 'relative', display: 'inline-block' }}>
      <div style={{ filter: `drop-shadow(3px 10px 32px ${family.shadow}) drop-shadow(0 2px 6px rgba(28,24,16,0.10))`, transition: 'filter 350ms ease' }}>
        <div style={{ width: S.W, height: S.H, background: T.baseStamp, WebkitMask: mask, mask, position: 'relative', display: 'flex', flexDirection: 'column' }}>
          <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none', zIndex: 5 }}>
            {isJapanese ? <JapaneseFrame ink={ink} /> : <PassportFrame ink={ink} />}
          </div>

          <div style={{ flex: 1, margin: S.PR, padding: S.IP, position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column' }}>
            <div style={{ flexShrink: 0, height: S.HH, display: 'flex', alignItems: 'center', justifyContent: isJapanese ? 'center' : 'space-between', borderBottom: `0.75px solid ${ink}20`, marginBottom: S.HG }}>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 6.5, letterSpacing: isJapanese ? '0.32em' : '0.22em', textTransform: 'uppercase', color: ink, opacity: isJapanese ? 0.52 : 0.46 }}>{label.series}</span>
              {!isJapanese && <span style={{ fontFamily: 'var(--font-mono)', fontSize: 5.5, letterSpacing: '0.14em', color: ink, opacity: 0.3 }}>ISSUED</span>}
            </div>

            <div style={{ flexShrink: 0, width: S.CW, height: S.PH, overflow: 'hidden', background: T.baseStamp, marginBottom: S.FG, position: 'relative' }}>
              <Engraving ink={ink} photoUrl={photoUrl} inkPlateUrl={inkPlateUrl} hatch={hatch} family={family} />
            </div>

            <div style={{ flex: 1, borderTop: `0.75px solid ${ink}20`, paddingTop: 8, display: 'flex', flexDirection: 'column', overflow: 'hidden' }}>
              {isJapanese ? (
                <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 3 }}>
                  <span style={{ fontFamily: 'var(--font-display)', fontSize: 17, fontStyle: 'italic', lineHeight: 1.15, color: ink, letterSpacing: '-0.01em' }}>{label.subject || 'Untitled'}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 6.5, letterSpacing: '0.22em', textTransform: 'uppercase', color: ink, opacity: 0.45, whiteSpace: 'nowrap', overflow: 'hidden', maxWidth: '100%' }}>{label.location} · {label.year}</span>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 14, fontWeight: 600, color: ink, opacity: 0.56, letterSpacing: '-0.01em', marginTop: 4 }}>¥1</span>
                </div>
              ) : (
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: 2, minWidth: 0 }}>
                    <span style={{ fontFamily: 'var(--font-display)', fontSize: 16, fontStyle: 'italic', lineHeight: 1.15, color: ink, letterSpacing: '-0.01em' }}>{label.subject || 'Untitled'}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 6.5, letterSpacing: '0.18em', textTransform: 'uppercase', color: ink, opacity: 0.44, whiteSpace: 'nowrap' }}>{label.location}</span>
                    <span style={{ fontFamily: 'var(--font-mono)', fontSize: 6, letterSpacing: '0.14em', color: ink, opacity: 0.32, marginTop: 1 }}>{label.year}</span>
                  </div>
                  <span style={{ fontFamily: 'var(--font-mono)', fontSize: 22, fontWeight: 600, color: ink, opacity: 0.55, letterSpacing: '-0.02em', flexShrink: 0 }}>1</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div style={{ position: 'absolute', top: '44%', right: -28, transform: 'translateY(-50%) rotate(-13deg)', opacity: 0.48, pointerEvents: 'none', zIndex: 10 }}>
        <Postmark ink={ink} isJapanese={isJapanese} date={postmarkDate || `${label.year || '2026'}`} />
      </div>
    </div>
  );
}
