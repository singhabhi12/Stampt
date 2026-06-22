import { useCallback, useRef, useState } from 'react';
import { useApp, useIsDesktop } from '../state/AppContext.jsx';
import { T, perfMask } from '../lib/stamp.js';
import PerfDivider from '../components/PerfDivider.jsx';
import { IconX, IconCamera, IconPhotos, IconCheck } from '../components/Icons.jsx';

const TERRA = '#B5481E';
const TERRA_DARK = '#9A3324';

function genPerfs(w, h, gap = 14) {
  const dots = [];
  const nH = Math.round(w / gap);
  const xOff = (w - (nH - 1) * gap) / 2;
  for (let i = 0; i < nH; i++) { dots.push({ x: xOff + i * gap, y: 0 }); dots.push({ x: xOff + i * gap, y: h }); }
  const nV = Math.round(h / gap);
  const yOff = (h - (nV - 1) * gap) / 2;
  for (let i = 1; i < nV - 1; i++) { dots.push({ x: 0, y: yOff + i * gap }); dots.push({ x: w, y: yOff + i * gap }); }
  return dots;
}

function DarkPerfStrip() {
  const edge = (e) => ({ position: 'absolute', [e]: -5, left: 0, right: 0, height: 10, backgroundImage: `radial-gradient(circle at 50% 50%, #18150F 4px, transparent 4.5px)`, backgroundSize: '16px 10px', backgroundPosition: '8px 50%', backgroundRepeat: 'repeat-x' });
  return <div style={{ position: 'relative', height: 14, background: 'rgba(255,255,255,0.045)', flexShrink: 0 }}><div style={edge('top')} /><div style={edge('bottom')} /></div>;
}

function Viewfinder({ w = 210, h = 280, photo }) {
  const r = 5.5, pad = r + 3;
  const dots = genPerfs(w, h, 14);
  return (
    <div style={{ position: 'relative', width: w, height: h }}>
      <div style={{ position: 'absolute', inset: 0, overflow: 'hidden', background: photo ? '#000' : 'transparent' }}>
        {photo && <img src={photo} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }} />}
        {!photo && <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(45deg,rgba(255,255,255,1) 0,rgba(255,255,255,1) .5px,transparent 0,transparent 50%),repeating-linear-gradient(-45deg,rgba(255,255,255,1) 0,rgba(255,255,255,1) .5px,transparent 0,transparent 50%)', backgroundSize: '10px 10px', opacity: 0.05 }} />}
        <div style={{ position: 'absolute', inset: 0, background: 'radial-gradient(ellipse at 50% 50%, transparent 45%, rgba(0,0,0,0.45) 100%)', pointerEvents: 'none' }} />
        {!photo && <div style={{ position: 'absolute', left: 0, right: 0, top: 0, height: 2, background: 'linear-gradient(to right, transparent 0%, rgba(181,72,30,0.6) 25%, rgba(181,72,30,0.95) 50%, rgba(181,72,30,0.6) 75%, transparent 100%)', animation: 'scan 4s cubic-bezier(0.4,0,0.6,1) 1.2s infinite' }} />}
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <svg width="28" height="28" viewBox="0 0 28 28">
            <line x1="14" y1="2" x2="14" y2="26" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <line x1="2" y1="14" x2="26" y2="14" stroke="rgba(255,255,255,0.16)" strokeWidth="1" />
            <circle cx="14" cy="14" r="2" fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
          </svg>
        </div>
      </div>
      <svg width={w + pad * 2} height={h + pad * 2} viewBox={`${-pad} ${-pad} ${w + pad * 2} ${h + pad * 2}`} style={{ position: 'absolute', top: -pad, left: -pad, pointerEvents: 'none' }}>
        {dots.map((d, i) => <circle key={i} cx={d.x} cy={d.y} r={r} fill={T.dark} stroke="rgba(255,255,255,0.30)" strokeWidth="1" />)}
      </svg>
    </div>
  );
}

/* ─── Mobile Entry ─────────────────────────────────────────────────── */
function Entry({ onClose, onPick, onSkip }) {
  const camRef = useRef(null);
  const libRef = useRef(null);
  const [camP, setCamP] = useState(false);
  const [libP, setLibP] = useState(false);

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (file) onPick(URL.createObjectURL(file));
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%' }}>
      <input ref={camRef} type="file" accept="image/*" capture="environment" onChange={onFile} style={{ display: 'none' }} />
      <input ref={libRef} type="file" accept="image/*" onChange={onFile} style={{ display: 'none' }} />

      <div style={{ height: 52, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px' }}>
        <button onClick={onClose} style={{ width: 36, height: 36, border: 'none', borderRadius: '50%', background: 'rgba(255,255,255,0.08)', color: 'rgba(255,255,255,0.65)', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center' }}><IconX /></button>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.40)' }}>New Stamp</span>
        <div style={{ width: 36 }} />
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center' }}>
        <Viewfinder w={210} h={280} />
        <div style={{ marginTop: 24, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8 }}>
          <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, fontStyle: 'italic', color: 'rgba(255,255,255,0.38)', letterSpacing: '-0.01em' }}>Frame what caught your eye.</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 9, color: 'rgba(255,255,255,0.18)', letterSpacing: '0.18em', textTransform: 'uppercase' }}>3 : 4 · Stamp Format</span>
        </div>
      </div>

      <DarkPerfStrip />

      <div style={{ flexShrink: 0, padding: '20px 24px 40px', display: 'flex', flexDirection: 'column', gap: 11 }}>
        <button onClick={() => camRef.current?.click()}
          onPointerDown={() => setCamP(true)} onPointerUp={() => setCamP(false)} onPointerLeave={() => setCamP(false)}
          style={{ width: '100%', height: 56, border: 'none', borderRadius: 2, background: camP ? TERRA_DARK : TERRA, color: T.base, fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.12em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 10, cursor: 'pointer', boxShadow: camP ? 'none' : '0 3px 0 rgba(181,72,30,0.48)', transform: camP ? 'translateY(3px)' : 'translateY(0)', transition: 'transform 80ms, box-shadow 80ms, background 80ms' }}>
          <IconCamera />Take Photo
        </button>
        <button onClick={() => libRef.current?.click()}
          onPointerDown={() => setLibP(true)} onPointerUp={() => setLibP(false)} onPointerLeave={() => setLibP(false)}
          style={{ width: '100%', height: 46, borderRadius: 2, background: libP ? 'rgba(255,255,255,0.06)' : 'transparent', border: '1.5px solid rgba(255,255,255,0.12)', color: 'rgba(255,255,255,0.48)', fontFamily: 'var(--font-body)', fontSize: 13, letterSpacing: '0.02em', display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 9, cursor: 'pointer', transition: 'background 80ms' }}>
          <IconPhotos />Choose from Library
        </button>
        <button onClick={onSkip} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 11.5, color: 'rgba(255,255,255,0.30)', letterSpacing: '0.04em', padding: '4px 0', marginTop: 2 }}>
          Continue without a photo
        </button>
      </div>
    </div>
  );
}

/* ─── Desktop Upload ──────────────────────────────────────────────── */
function DesktopUpload({ onPick, onSkip, onClose }) {
  const fileRef = useRef(null);
  const [dragging, setDragging] = useState(false);
  const [btnP, setBtnP] = useState(false);

  const onFile = (e) => {
    const file = e.target.files?.[0];
    if (file) onPick(URL.createObjectURL(file));
  };

  const onDrop = useCallback((e) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && file.type.startsWith('image/')) onPick(URL.createObjectURL(file));
  }, [onPick]);

  const dropMask = perfMask(5, 16);

  return (
    <div style={{ flex: 1, display: 'flex', height: '100%', overflow: 'hidden' }}>
      <input ref={fileRef} type="file" accept="image/*" onChange={onFile} style={{ display: 'none' }} />

      <div style={{ width: '58%', borderRight: `1px solid ${T.borderFaint}`, padding: '48px 56px', display: 'flex', flexDirection: 'column', overflowY: 'auto' }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, marginBottom: 32 }}>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, fontWeight: 500, letterSpacing: '0.10em', color: TERRA }}>1 · Upload</span>
          <span style={{ color: '#D0C8BA', fontFamily: 'var(--font-mono)', fontSize: 10 }}>→</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: T.inkFaint, letterSpacing: '0.10em' }}>2 · Ink & Theme</span>
          <span style={{ color: '#D0C8BA', fontFamily: 'var(--font-mono)', fontSize: 10 }}>→</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: T.inkFaint, letterSpacing: '0.10em' }}>3 · Process</span>
          <span style={{ color: '#D0C8BA', fontFamily: 'var(--font-mono)', fontSize: 10 }}>→</span>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: T.inkFaint, letterSpacing: '0.10em' }}>4 · Label</span>
        </div>

        <h1 style={{ fontFamily: 'var(--font-display)', fontSize: 40, color: T.ink, letterSpacing: '-0.02em', lineHeight: 1.1, marginBottom: 8 }}>New Stamp</h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: T.inkFaint, marginBottom: 36, lineHeight: 1.55 }}>Upload a photo to begin. Works best with architecture, landscapes, and portraits with clear outlines.</p>

        <div
          onClick={() => fileRef.current?.click()}
          onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
          onDragLeave={() => setDragging(false)}
          onDrop={onDrop}
          style={{
            flex: 1, minHeight: 340,
            background: dragging ? `${T.baseStamp}` : T.baseStamp,
            border: dragging ? `2px dashed ${TERRA}` : '2px dashed transparent',
            cursor: 'pointer',
            display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', gap: 18,
            WebkitMask: dropMask, mask: dropMask,
            transition: 'border-color 150ms',
          }}
        >
          <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={T.inkFaint} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
            <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
          </svg>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontFamily: 'var(--font-display)', fontSize: 26, color: T.inkMuted, marginBottom: 6, letterSpacing: '-0.01em' }}>Drop your photo here</div>
            <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: T.inkFaint }}>or click to browse files</div>
          </div>
          <button
            onClick={(e) => { e.stopPropagation(); fileRef.current?.click(); }}
            onPointerDown={() => setBtnP(true)} onPointerUp={() => setBtnP(false)} onPointerLeave={() => setBtnP(false)}
            style={{
              background: TERRA, color: '#F7F2E9', border: 'none', borderRadius: 2,
              padding: '12px 32px', fontFamily: 'var(--font-body)', fontSize: 12, fontWeight: 500,
              textTransform: 'uppercase', letterSpacing: '0.12em',
              boxShadow: btnP ? 'none' : '0 3px 0 rgba(181,72,30,0.45)',
              transform: btnP ? 'translateY(3px)' : 'translateY(0)',
              transition: 'transform 80ms, box-shadow 80ms',
              cursor: 'pointer',
            }}
          >Choose File</button>
          <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: T.inkFaint, letterSpacing: '0.08em' }}>JPG · PNG · HEIC · TIFF · up to 30 MB</span>
        </div>

        <button onClick={onSkip} style={{ background: 'none', border: 'none', cursor: 'pointer', fontFamily: 'var(--font-body)', fontSize: 12, color: T.inkFaint, padding: '12px 0', letterSpacing: '0.02em', alignSelf: 'flex-start' }}>
          Continue without a photo →
        </button>
      </div>

      <div style={{ flex: 1, padding: '48px 48px 48px 40px', overflowY: 'auto' }}>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 10, fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.26em', color: T.inkFaint, display: 'block', marginBottom: 28 }}>What makes a great stamp?</span>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 28 }}>
          {[
            { n: '01', t: 'Strong contrast', d: 'Bold outlines and clear shapes translate best into the engraving effect.' },
            { n: '02', t: 'Meaningful subject', d: 'Architecture, landmarks, and natural scenes read well at small stamp sizes.' },
            { n: '03', t: 'Even light', d: 'Evenly lit photos without harsh shadows produce cleaner line extraction.' },
          ].map((tip, i) => (
            <div key={i}>
              <div style={{ display: 'flex', gap: 20, alignItems: 'flex-start' }}>
                <span style={{ fontFamily: 'var(--font-mono)', fontSize: 30, color: T.baseDeep, lineHeight: 1, flexShrink: 0, width: 36 }}>{tip.n}</span>
                <div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: 14, fontWeight: 500, color: T.ink, marginBottom: 4 }}>{tip.t}</div>
                  <div style={{ fontFamily: 'var(--font-body)', fontSize: 13, color: T.inkFaint, lineHeight: 1.55 }}>{tip.d}</div>
                </div>
              </div>
              {i < 2 && <div style={{ height: 1, background: T.borderFaint, marginTop: 28 }} />}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ─── Crop (shared mobile/desktop) ────────────────────────────────── */

const ASPECT = 3 / 4;
const MIN_CROP_W = 80;
const HANDLE_SIZE = 36;

function cropImageToCanvas(imgEl, box, containerRect) {
  const natW = imgEl.naturalWidth;
  const natH = imgEl.naturalHeight;
  const cw = containerRect.width;
  const ch = containerRect.height;

  const imgAspect = natW / natH;
  const containerAspect = cw / ch;
  let renderedW, renderedH, offsetX, offsetY;

  if (imgAspect > containerAspect) {
    renderedW = cw;
    renderedH = cw / imgAspect;
    offsetX = 0;
    offsetY = (ch - renderedH) / 2;
  } else {
    renderedH = ch;
    renderedW = ch * imgAspect;
    offsetX = (cw - renderedW) / 2;
    offsetY = 0;
  }

  const scaleX = natW / renderedW;
  const scaleY = natH / renderedH;
  const sx = (box.x - offsetX) * scaleX;
  const sy = (box.y - offsetY) * scaleY;
  const sw = box.w * scaleX;
  const sh = box.h * scaleY;

  const canvas = document.createElement('canvas');
  canvas.width = Math.round(Math.max(1, sw));
  canvas.height = Math.round(Math.max(1, sh));
  const ctx = canvas.getContext('2d');
  ctx.drawImage(imgEl,
    Math.max(0, sx), Math.max(0, sy), Math.min(sw, natW), Math.min(sh, natH),
    0, 0, canvas.width, canvas.height,
  );
  return canvas;
}

function Crop({ photo, onCancel, onConfirm }) {
  const photoRef = useRef(null);
  const imgRef = useRef(null);
  const containerSize = useRef({ w: 0, h: 0 });

  const initW = 234;
  const initH = Math.round(initW / ASPECT);
  const [box, setBox] = useState({ x: 0, y: 0, w: initW, h: initH });
  const [mode, setMode] = useState(null);
  const [interacted, setInteracted] = useState(false);
  const [doneP, setDoneP] = useState(false);
  const startRef = useRef(null);

  const clampBox = useCallback((b, cw, ch) => {
    let { x, y, w, h } = b;
    w = Math.max(MIN_CROP_W, Math.min(w, cw));
    h = w / ASPECT;
    if (h > ch) { h = ch; w = h * ASPECT; }
    x = Math.max(0, Math.min(x, cw - w));
    y = Math.max(0, Math.min(y, ch - h));
    return { x, y, w, h };
  }, []);

  const onImgLoad = useCallback(() => {
    const rect = photoRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cw = rect.width;
    const ch = rect.height;
    containerSize.current = { w: cw, h: ch };
    const fitW = Math.min(cw * 0.65, ch * ASPECT * 0.65);
    const fitH = fitW / ASPECT;
    setBox(clampBox({
      x: (cw - fitW) / 2,
      y: (ch - fitH) / 2,
      w: fitW,
      h: fitH,
    }, cw, ch));
  }, [clampBox]);

  const onPointerDown = useCallback((e, m) => {
    e.stopPropagation();
    e.currentTarget.setPointerCapture(e.pointerId);
    setMode(m);
    setInteracted(true);
    startRef.current = { px: e.clientX, py: e.clientY, box: { ...box } };
  }, [box]);

  const onPointerMove = useCallback((e) => {
    if (!startRef.current || !mode) return;
    const { px, py, box: sb } = startRef.current;
    const dx = e.clientX - px;
    const dy = e.clientY - py;
    const { w: cw, h: ch } = containerSize.current;

    if (mode === 'move') {
      setBox(clampBox({ ...sb, x: sb.x + dx, y: sb.y + dy }, cw, ch));
      return;
    }

    let nw = sb.w, nx = sb.x, ny = sb.y;
    if (mode === 'tl') {
      nw = sb.w - dx;
      nx = sb.x + dx;
      ny = sb.y + dy;
    } else if (mode === 'tr') {
      nw = sb.w + dx;
    } else if (mode === 'bl') {
      nw = sb.w - dx;
      nx = sb.x + dx;
    } else if (mode === 'br') {
      nw = sb.w + dx;
    }

    nw = Math.max(MIN_CROP_W, nw);
    const nh = nw / ASPECT;

    if (mode === 'tl') {
      nx = sb.x + sb.w - nw;
      ny = sb.y + sb.h - nh;
    } else if (mode === 'tr') {
      ny = sb.y + sb.h - nh;
    } else if (mode === 'bl') {
      nx = sb.x + sb.w - nw;
    }

    setBox(clampBox({ x: nx, y: ny, w: nw, h: nh }, cw, ch));
  }, [mode, clampBox]);

  const onPointerUp = useCallback(() => {
    setMode(null);
    startRef.current = null;
  }, []);

  const handleConfirm = useCallback(() => {
    const imgEl = imgRef.current;
    const rect = photoRef.current?.getBoundingClientRect();
    if (!imgEl || !rect) { onConfirm(photo); return; }
    const canvas = cropImageToCanvas(imgEl, box, rect);
    canvas.toBlob((blob) => {
      if (blob) onConfirm(URL.createObjectURL(blob));
      else onConfirm(photo);
    }, 'image/jpeg', 0.92);
  }, [photo, box, onConfirm]);

  const shade = 'rgba(18,15,9,0.74)';
  const bw = 2.5;

  const handleStyle = (cursor) => ({
    position: 'absolute', width: HANDLE_SIZE, height: HANDLE_SIZE,
    cursor, touchAction: 'none', zIndex: 3,
  });

  const cornerMark = (pos) => {
    const sz = 20;
    const styles = {
      tl: { top: -1, left: -1, borderTop: `${bw}px solid white`, borderLeft: `${bw}px solid white` },
      tr: { top: -1, right: -1, borderTop: `${bw}px solid white`, borderRight: `${bw}px solid white` },
      bl: { bottom: -1, left: -1, borderBottom: `${bw}px solid white`, borderLeft: `${bw}px solid white` },
      br: { bottom: -1, right: -1, borderBottom: `${bw}px solid white`, borderRight: `${bw}px solid white` },
    };
    return <div style={{ position: 'absolute', width: sz, height: sz, ...styles[pos], pointerEvents: 'none', zIndex: 4 }} />;
  };

  return (
    <div style={{ display: 'flex', flexDirection: 'column', height: '100%', background: T.dark }}>
      <div style={{ height: 52, flexShrink: 0, display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 20px' }}>
        <button onClick={onCancel} style={{ fontFamily: 'var(--font-body)', fontSize: 14, color: 'rgba(255,255,255,0.50)', background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0' }}>Cancel</button>
        <span style={{ fontFamily: 'var(--font-body)', fontSize: 11, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.22em', color: 'rgba(255,255,255,0.40)' }}>Frame Your Stamp</span>
        <button onClick={handleConfirm} style={{ width: 36, height: 36, border: 'none', borderRadius: '50%', background: TERRA, color: 'white', cursor: 'pointer', display: 'flex', alignItems: 'center', justifyContent: 'center', boxShadow: '0 2px 8px rgba(181,72,30,0.50)' }}><IconCheck /></button>
      </div>

      <div
        ref={photoRef}
        onPointerMove={onPointerMove}
        onPointerUp={onPointerUp}
        onPointerCancel={onPointerUp}
        style={{ flex: 1, position: 'relative', overflow: 'hidden', background: '#000', touchAction: 'none' }}
      >
        {photo ? (
          <img ref={imgRef} src={photo} alt="" draggable="false" onLoad={onImgLoad}
            style={{ width: '100%', height: '100%', objectFit: 'contain', display: 'block', userSelect: 'none', WebkitUserSelect: 'none' }} />
        ) : (
          <div style={{ position: 'absolute', inset: 0, backgroundImage: 'repeating-linear-gradient(45deg,#fff 0,#fff .5px,transparent 0,transparent 50%),repeating-linear-gradient(-45deg,#fff 0,#fff .5px,transparent 0,transparent 50%)', backgroundSize: '12px 12px', opacity: 0.06 }} />
        )}

        {/* Shade overlays */}
        <div style={{ position: 'absolute', top: 0, left: 0, right: 0, height: box.y, background: shade, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: box.y + box.h, left: 0, right: 0, bottom: 0, background: shade, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: box.y, left: 0, width: box.x, height: box.h, background: shade, pointerEvents: 'none' }} />
        <div style={{ position: 'absolute', top: box.y, left: box.x + box.w, right: 0, height: box.h, background: shade, pointerEvents: 'none' }} />

        {/* Crop frame */}
        <div style={{ position: 'absolute', left: box.x, top: box.y, width: box.w, height: box.h, pointerEvents: 'none' }}>
          <div style={{ position: 'absolute', inset: 0, border: '1.5px solid rgba(255,255,255,0.6)' }} />

          {/* Rule-of-thirds grid */}
          <div style={{ position: 'absolute', left: '33.33%', top: 0, bottom: 0, width: 1, background: 'rgba(255,255,255,0.15)' }} />
          <div style={{ position: 'absolute', left: '66.66%', top: 0, bottom: 0, width: 1, background: 'rgba(255,255,255,0.15)' }} />
          <div style={{ position: 'absolute', top: '33.33%', left: 0, right: 0, height: 1, background: 'rgba(255,255,255,0.15)' }} />
          <div style={{ position: 'absolute', top: '66.66%', left: 0, right: 0, height: 1, background: 'rgba(255,255,255,0.15)' }} />

          {cornerMark('tl')}
          {cornerMark('tr')}
          {cornerMark('bl')}
          {cornerMark('br')}

          {/* Hint */}
          <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', opacity: interacted ? 0 : 1, transition: 'opacity 300ms', pointerEvents: 'none' }}>
            <span style={{ fontFamily: 'var(--font-body)', fontSize: 9, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.24em', color: 'rgba(255,255,255,0.50)', animation: 'pulse 2.4s ease-in-out infinite' }}>Drag to Frame</span>
          </div>
        </div>

        {/* Move handle (center of crop) */}
        <div
          onPointerDown={(e) => onPointerDown(e, 'move')}
          style={{
            position: 'absolute',
            left: box.x + HANDLE_SIZE / 2,
            top: box.y + HANDLE_SIZE / 2,
            width: box.w - HANDLE_SIZE,
            height: box.h - HANDLE_SIZE,
            cursor: mode === 'move' ? 'grabbing' : 'grab',
            touchAction: 'none', zIndex: 2,
          }}
        />

        {/* Resize handles — corners */}
        <div onPointerDown={(e) => onPointerDown(e, 'tl')}
          style={{ ...handleStyle('nwse-resize'), left: box.x - HANDLE_SIZE / 2, top: box.y - HANDLE_SIZE / 2 }} />
        <div onPointerDown={(e) => onPointerDown(e, 'tr')}
          style={{ ...handleStyle('nesw-resize'), left: box.x + box.w - HANDLE_SIZE / 2, top: box.y - HANDLE_SIZE / 2 }} />
        <div onPointerDown={(e) => onPointerDown(e, 'bl')}
          style={{ ...handleStyle('nesw-resize'), left: box.x - HANDLE_SIZE / 2, top: box.y + box.h - HANDLE_SIZE / 2 }} />
        <div onPointerDown={(e) => onPointerDown(e, 'br')}
          style={{ ...handleStyle('nwse-resize'), left: box.x + box.w - HANDLE_SIZE / 2, top: box.y + box.h - HANDLE_SIZE / 2 }} />

        {/* Dimension badge */}
        <div style={{ position: 'absolute', bottom: 14, left: '50%', transform: 'translateX(-50%)', fontFamily: 'var(--font-mono)', fontSize: 9, color: 'rgba(255,255,255,0.32)', textTransform: 'uppercase', letterSpacing: '0.16em', background: 'rgba(0,0,0,0.28)', padding: '5px 11px', borderRadius: 2, pointerEvents: 'none', whiteSpace: 'nowrap' }}>
          3 : 4 · {Math.round(box.w)} × {Math.round(box.h)}
        </div>
      </div>

      <div style={{ flexShrink: 0, padding: '16px 24px 38px', background: 'rgba(255,255,255,0.03)', borderTop: '1px solid rgba(255,255,255,0.07)' }}>
        <button onClick={handleConfirm}
          onPointerDown={() => setDoneP(true)} onPointerUp={() => setDoneP(false)} onPointerLeave={() => setDoneP(false)}
          style={{ width: '100%', height: 54, border: 'none', borderRadius: 2, background: doneP ? TERRA_DARK : TERRA, color: T.base, fontFamily: 'var(--font-body)', fontSize: 13, fontWeight: 500, textTransform: 'uppercase', letterSpacing: '0.12em', cursor: 'pointer', boxShadow: doneP ? 'none' : '0 3px 0 rgba(181,72,30,0.48)', transform: doneP ? 'translateY(3px)' : 'translateY(0)', transition: 'transform 80ms, box-shadow 80ms, background 80ms' }}>
          Use this Frame
        </button>
      </div>
    </div>
  );
}

export default function Capture() {
  const { goBack, navigate, updateDraft } = useApp();
  const desktop = useIsDesktop();
  const [photo, setPhoto] = useState(null);
  const [step, setStep] = useState('entry');

  if (step === 'entry') {
    if (desktop) {
      return (
        <DesktopUpload
          onPick={(url) => { setPhoto(url); setStep('crop'); }}
          onSkip={() => { updateDraft({ photoUrl: null }); navigate('ink'); }}
          onClose={goBack}
        />
      );
    }
    return (
      <Entry
        onClose={goBack}
        onPick={(url) => { setPhoto(url); setStep('crop'); }}
        onSkip={() => { updateDraft({ photoUrl: null }); navigate('ink'); }}
      />
    );
  }
  return (
    <Crop
      photo={photo}
      onCancel={() => setStep('entry')}
      onConfirm={(croppedUrl) => { updateDraft({ photoUrl: croppedUrl }); navigate('ink'); }}
    />
  );
}
