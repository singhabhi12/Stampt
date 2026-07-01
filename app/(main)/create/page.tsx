"use client";

import { Fragment, useCallback, useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { T, INK_FAMILIES, THEME_PACKS, inkById, themeById, perfMask } from "@/lib/stamp";
import { prepareImage, generateStamp, saveStamp, fetchCollections } from "@/lib/api";
import PerfDivider from "@/components/PerfDivider";
import { IconX, IconCamera, IconPhotos, IconCheck, IconBack } from "@/components/Icons";

type Step = "upload" | "preview" | "configure" | "generating" | "result";

interface Draft {
  photoUrl: string | null;
  photoDataUrl: string | null;
  inkId: string;
  themeId: string | null;
  labels: { subject: string; series: string; location: string; year: string };
  finalImageUrl: string | null;
}

const emptyDraft = (): Draft => ({
  photoUrl: null,
  photoDataUrl: null,
  inkId: "terra",
  themeId: null,
  labels: { subject: "", series: "", location: "", year: "2026" },
  finalImageUrl: null,
});

/* ─── Step 1: Upload ──────────────────────────────────────────────────── */

function UploadStep({
  onPick,
  onClose,
  desktop,
}: {
  onPick: (url: string) => void;
  onClose: () => void;
  desktop: boolean;
}) {
  const camRef = useRef<HTMLInputElement>(null);
  const libRef = useRef<HTMLInputElement>(null);
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);

  const onFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) onPick(URL.createObjectURL(file));
  };

  const onDrop = useCallback(
    (e: React.DragEvent) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file && file.type.startsWith("image/")) onPick(URL.createObjectURL(file));
    },
    [onPick]
  );

  if (desktop) {
    const dropMask = perfMask(5, 16);

    return (
      <div style={{ flex: 1, display: "flex", height: "100%", overflow: "hidden" }}>
        <input ref={fileRef} type="file" accept="image/*" onChange={onFile} style={{ display: "none" }} />
        <div style={{ width: "58%", borderRight: `1px solid ${T.borderFaint}`, padding: "48px 56px", display: "flex", flexDirection: "column", overflowY: "auto" }}>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: 40, color: T.ink, letterSpacing: "-0.02em", lineHeight: 1.1, marginBottom: 8 }}>New Stamp</h1>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: T.inkFaint, marginBottom: 36, lineHeight: 1.55 }}>Upload a photo to begin. Works best with architecture, landscapes, and portraits with clear outlines.</p>
          <div
            onClick={() => fileRef.current?.click()}
            onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
            onDragLeave={() => setDragging(false)}
            onDrop={onDrop}
            style={{
              flex: 1, minHeight: 340,
              background: T.baseStamp,
              border: dragging ? "2px dashed #B5481E" : "2px dashed transparent",
              cursor: "pointer",
              display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 18,
              WebkitMask: dropMask, mask: dropMask,
              transition: "border-color 150ms",
            }}
          >
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke={T.inkFaint} strokeWidth="1.3" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21 15v4a2 2 0 01-2 2H5a2 2 0 01-2-2v-4M17 8l-5-5-5 5M12 3v12" />
            </svg>
            <div style={{ textAlign: "center" }}>
              <div style={{ fontFamily: "var(--font-display)", fontSize: 26, color: T.inkMuted, marginBottom: 6 }}>Drop your photo here</div>
              <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: T.inkFaint }}>or click to browse files</div>
            </div>
          </div>
        </div>
        <div style={{ flex: 1, padding: "48px", overflowY: "auto" }}>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 10, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.26em", color: T.inkFaint, display: "block", marginBottom: 28 }}>What makes a great stamp?</span>
          {[
            { n: "01", t: "Strong contrast", d: "Bold outlines and clear shapes translate best into the engraving effect." },
            { n: "02", t: "Meaningful subject", d: "Architecture, landmarks, and natural scenes read well at small stamp sizes." },
            { n: "03", t: "Even light", d: "Evenly lit photos without harsh shadows produce cleaner results." },
          ].map((tip, i) => (
            <div key={i} style={{ marginBottom: 28 }}>
              <div style={{ display: "flex", gap: 20, alignItems: "flex-start" }}>
                <span style={{ fontFamily: "var(--font-mono)", fontSize: 30, color: T.baseDeep, lineHeight: 1, width: 36 }}>{tip.n}</span>
                <div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: 14, fontWeight: 500, color: T.ink, marginBottom: 4 }}>{tip.t}</div>
                  <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: T.inkFaint, lineHeight: 1.55 }}>{tip.d}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: T.dark }}>
      <input ref={camRef} type="file" accept="image/*" capture="environment" onChange={onFile} style={{ display: "none" }} />
      <input ref={libRef} type="file" accept="image/*" onChange={onFile} style={{ display: "none" }} />

      <div style={{ height: 52, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}>
        <button onClick={onClose} style={{ width: 36, height: 36, border: "none", borderRadius: "50%", background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.65)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><IconX /></button>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.22em", color: "rgba(255,255,255,0.40)" }}>New Stamp</span>
        <div style={{ width: 36 }} />
      </div>

      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center" }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 18, fontStyle: "italic", color: "rgba(255,255,255,0.38)" }}>Frame what caught your eye.</span>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 9, color: "rgba(255,255,255,0.18)", letterSpacing: "0.18em", textTransform: "uppercase", marginTop: 8 }}>JPG · PNG · HEIC</span>
      </div>

      <div style={{ flexShrink: 0, padding: "20px 24px 40px", display: "flex", flexDirection: "column", gap: 11 }}>
        <button onClick={() => camRef.current?.click()} style={{ width: "100%", height: 56, border: "none", borderRadius: 2, background: "#B5481E", color: T.base, fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.12em", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer", boxShadow: "0 3px 0 rgba(181,72,30,0.48)" }}>
          <IconCamera />Take Photo
        </button>
        <button onClick={() => libRef.current?.click()} style={{ width: "100%", height: 46, borderRadius: 2, background: "transparent", border: "1.5px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.48)", fontFamily: "var(--font-body)", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 9, cursor: "pointer" }}>
          <IconPhotos />Choose from Library
        </button>
      </div>
    </div>
  );
}

/* ─── Step 1b: Preview ────────────────────────────────────────────────── */

function PreviewStep({
  photoUrl,
  onConfirm,
  onBack,
}: {
  photoUrl: string;
  onConfirm: () => void;
  onBack: () => void;
}) {
  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: T.dark }}>
      <div style={{ height: 52, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px" }}>
        <button onClick={onBack} style={{ width: 36, height: 36, border: "none", borderRadius: "50%", background: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.65)", cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IconBack />
        </button>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.22em", color: "rgba(255,255,255,0.40)" }}>Review Photo</span>
        <div style={{ width: 36 }} />
      </div>

      <div style={{ flex: 1, display: "flex", alignItems: "center", justifyContent: "center", padding: "16px 24px", overflow: "hidden" }}>
        <img
          src={photoUrl}
          alt="Selected photo"
          style={{ maxWidth: "100%", maxHeight: "100%", objectFit: "contain", display: "block", borderRadius: 2 }}
        />
      </div>

      <div style={{ flexShrink: 0, padding: "20px 24px 40px", display: "flex", flexDirection: "column", gap: 11 }}>
        <button onClick={onConfirm} style={{ width: "100%", height: 56, border: "none", borderRadius: 2, background: "#B5481E", color: T.base, fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.12em", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, cursor: "pointer", boxShadow: "0 3px 0 rgba(181,72,30,0.48)" }}>
          <IconCheck />Use This Photo
        </button>
        <button onClick={onBack} style={{ width: "100%", height: 46, borderRadius: 2, background: "transparent", border: "1.5px solid rgba(255,255,255,0.12)", color: "rgba(255,255,255,0.48)", fontFamily: "var(--font-body)", fontSize: 13, display: "flex", alignItems: "center", justifyContent: "center", gap: 9, cursor: "pointer" }}>
          Choose Different Photo
        </button>
      </div>
    </div>
  );
}

/* ─── Step 2: Configure (ink + theme + labels) ───────────────────────── */

function ConfigureStep({
  draft,
  setDraft,
  onGenerate,
  onBack,
  desktop,
}: {
  draft: Draft;
  setDraft: (fn: (d: Draft) => Draft) => void;
  onGenerate: () => void;
  onBack: () => void;
  desktop: boolean;
}) {
  const family = inkById(draft.inkId);
  const theme = draft.themeId ? themeById(draft.themeId) : null;
  const canGenerate = !!draft.themeId && (draft.labels.subject.trim().length > 0);
  const [generating, setGenerating] = useState(false);

  const setLabel = (k: string) => (v: string) =>
    setDraft((d) => ({ ...d, labels: { ...d.labels, [k]: v } }));

  return (
    <div style={{ display: "flex", flexDirection: desktop ? "row" : "column", height: "100%", background: T.base }}>
      {!desktop && (
        <div style={{ height: 44, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", borderBottom: `1px solid ${T.borderFaint}` }}>
          <button onClick={onBack} style={{ width: 36, height: 36, border: "none", borderRadius: "50%", background: "rgba(28,24,16,0.06)", color: T.inkMuted, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><IconBack /></button>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.22em", color: T.inkFaint }}>Ink & Details</span>
          <div style={{ width: 36 }} />
        </div>
      )}

      {desktop && (
        <div style={{ width: "42%", borderRight: `1px solid ${T.borderFaint}`, background: T.baseDeep, display: "flex", alignItems: "center", justifyContent: "center", padding: 48, flexDirection: "column", gap: 16 }}>
          {draft.photoUrl && (
            <div style={{ width: 180, borderRadius: 2, overflow: "hidden", boxShadow: "var(--shadow-md)" }}>
              <img src={draft.photoUrl} alt="" style={{ width: "100%", display: "block", filter: family.filter }} />
            </div>
          )}
          <div style={{ display: "flex", alignItems: "center", gap: 7 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: family.color }} />
            <span style={{ fontFamily: "var(--font-body)", fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.22em", color: family.color }}>{family.label} Ink</span>
          </div>
        </div>
      )}

      <div className="scroller" style={{ flex: 1, overflowY: "auto", padding: desktop ? "48px 52px" : "20px 24px" }}>
        {desktop && <h2 style={{ fontFamily: "var(--font-display)", fontSize: 36, color: T.ink, letterSpacing: "-0.02em", marginBottom: 24 }}>Configure Your Stamp</h2>}

        {/* Ink swatches */}
        <div style={{ marginBottom: 24 }}>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 9.5, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.24em", color: T.inkFaint }}>Ink Family</span>
          <div style={{ display: "flex", justifyContent: "space-between", marginTop: 14, gap: 8 }}>
            {INK_FAMILIES.map((f) => (
              <button key={f.id} onClick={() => setDraft((d) => ({ ...d, inkId: f.id }))}
                style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 7, background: "none", border: "none", cursor: "pointer", padding: 0 }}>
                <div style={{ width: 60, height: 48, background: f.color, borderRadius: 2, outline: f.id === draft.inkId ? `2.5px solid ${f.color}` : "2.5px solid transparent", outlineOffset: f.id === draft.inkId ? 3 : 0, boxShadow: f.id === draft.inkId ? `0 4px 0 ${f.shadow}` : "0 2px 6px rgba(28,24,16,0.16)", transition: "outline 180ms ease, outline-offset 180ms ease, box-shadow 200ms ease", position: "relative", overflow: "hidden" }}>
                  {f.id === draft.inkId && (
                    <div style={{ position: "absolute", inset: 0, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="20" height="15" viewBox="0 0 20 15" fill="none"><polyline points="1.5 7.5 7.5 13.5 18.5 1.5" stroke="rgba(247,242,233,0.88)" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                  )}
                </div>
                <span style={{ fontFamily: "var(--font-body)", fontSize: 8.5, fontWeight: f.id === draft.inkId ? 500 : 400, textTransform: "uppercase", letterSpacing: "0.14em", color: f.id === draft.inkId ? f.color : T.inkFaint }}>{f.short}</span>
              </button>
            ))}
          </div>
        </div>

        <PerfDivider />

        {/* Theme packs */}
        <div style={{ marginTop: 20, marginBottom: 24 }}>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 9.5, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.24em", color: T.inkFaint }}>Frame Theme</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 10, marginTop: 14 }}>
            {THEME_PACKS.map((t) => (
              <div key={t.id} role="button" onClick={() => setDraft((d) => ({ ...d, themeId: d.themeId === t.id ? null : t.id }))}
                style={{ display: "flex", gap: 14, alignItems: "center", padding: "13px", background: t.id === draft.themeId ? `${family.color}0D` : T.baseDeep, border: t.id === draft.themeId ? `1.5px solid ${family.color}60` : `1.5px solid ${T.border}`, borderRadius: 2, cursor: "pointer", transition: "background 200ms, border-color 200ms" }}>
                <div style={{ flex: 1 }}>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: 8.5, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.22em", color: T.inkFaint, display: "block" }}>{t.series}</span>
                  <span style={{ fontFamily: "var(--font-display)", fontSize: 16, lineHeight: 1.18, color: T.ink, display: "block", marginTop: 4 }}>{t.name}</span>
                  <span style={{ fontFamily: "var(--font-body)", fontSize: 10.5, lineHeight: 1.5, color: T.inkFaint, display: "block", marginTop: 6 }}>{t.desc}</span>
                </div>
                <div style={{ flexShrink: 0 }}>
                  {t.id === draft.themeId ? (
                    <div style={{ width: 20, height: 20, borderRadius: "50%", background: family.color, display: "flex", alignItems: "center", justifyContent: "center" }}>
                      <svg width="11" height="9" viewBox="0 0 11 9" fill="none"><polyline points="1 4.5 4.5 8 10 1" stroke="rgba(247,242,233,0.95)" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                    </div>
                  ) : (
                    <div style={{ width: 20, height: 20, borderRadius: "50%", border: `1.5px solid ${T.border}` }} />
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        <PerfDivider />

        {/* Labels */}
        <div style={{ marginTop: 20, marginBottom: 24 }}>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 9.5, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.24em", color: T.inkFaint }}>Stamp Details</span>
          <div style={{ display: "flex", flexDirection: "column", gap: 17, marginTop: 14 }}>
            <LabelField label="Subject" value={draft.labels.subject} onChange={setLabel("subject")} serif placeholder="What's pictured" />
            <LabelField label="Series" value={draft.labels.series} onChange={setLabel("series")} mono placeholder="Series name" />
            <div style={{ display: "grid", gridTemplateColumns: "1fr 96px", gap: 16 }}>
              <LabelField label="Location" value={draft.labels.location} onChange={setLabel("location")} placeholder="City, Country" />
              <LabelField label="Year" value={draft.labels.year} onChange={setLabel("year")} mono placeholder="2026" />
            </div>
          </div>
        </div>

        <button onClick={() => { if (canGenerate && !generating) { setGenerating(true); onGenerate(); } }} disabled={!canGenerate || generating}
          style={{ width: "100%", height: 54, border: "none", borderRadius: 2, background: canGenerate ? family.color : T.border, color: canGenerate ? T.base : T.inkFaint, fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.12em", cursor: canGenerate && !generating ? "pointer" : "default", boxShadow: canGenerate && !generating ? `0 3px 0 ${family.shadow}` : "none", marginBottom: 32, display: "flex", alignItems: "center", justifyContent: "center", gap: 10, opacity: generating ? 0.85 : 1, transition: "opacity 150ms, box-shadow 80ms" }}>
          {generating && (
            <svg width="16" height="16" viewBox="0 0 16 16" style={{ animation: "spin 0.8s linear infinite" }}>
              <circle cx="8" cy="8" r="6" fill="none" stroke="rgba(247,242,233,0.3)" strokeWidth="2" />
              <path d="M8 2a6 6 0 014.24 1.76" fill="none" stroke="rgba(247,242,233,0.9)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
          {generating ? "Preparing…" : canGenerate ? "Generate Stamp" : "Fill in subject & choose a frame"}
        </button>
      </div>
    </div>
  );
}

function LabelField({ label, value, onChange, serif, mono, placeholder }: {
  label: string; value: string; onChange: (v: string) => void; serif?: boolean; mono?: boolean; placeholder?: string;
}) {
  const [focused, setFocused] = useState(false);
  const fam = serif ? "var(--font-display)" : mono ? "var(--font-mono)" : "var(--font-body)";
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 5 }}>
      <label style={{ fontFamily: "var(--font-body)", fontSize: 9, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.24em", color: T.inkFaint }}>{label}</label>
      <input type="text" value={value} placeholder={placeholder} onChange={(e) => onChange(e.target.value)}
        onFocus={() => setFocused(true)} onBlur={() => setFocused(false)}
        style={{ background: "none", border: "none", borderBottom: `1px solid ${focused ? T.border : T.borderFaint}`, padding: "5px 0 8px", width: "100%", fontFamily: fam, fontStyle: serif ? "italic" : "normal", fontSize: serif ? 17 : mono ? 14 : 15, color: T.ink, borderRadius: 0, WebkitAppearance: "none", appearance: "none", boxSizing: "border-box" }} />
    </div>
  );
}

/* ─── Step 3: Generating ──────────────────────────────────────────────── */

function GeneratingStep({ ink }: { ink: string }) {
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 24, padding: 48 }}>
      <div style={{ width: 48, height: 48, borderRadius: "50%", border: `3px solid ${ink}33`, borderTopColor: ink, animation: "spin 0.8s linear infinite" }} />
      <div style={{ textAlign: "center" }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 24, color: T.ink, marginBottom: 8 }}>Creating your stamp…</div>
        <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: T.inkFaint, lineHeight: 1.55 }}>AI is engraving your photo and composing the frame.</div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: T.inkFaint, letterSpacing: "0.10em", marginTop: 12 }}>This may take up to 2 minutes</div>
      </div>
    </div>
  );
}

/* ─── Step 4: Result ──────────────────────────────────────────────────── */

function ResultStep({
  draft,
  onSave,
  onRetry,
  genError,
  saveError,
  saving,
  desktop,
}: {
  draft: Draft;
  onSave: (collectionId?: string, newCollectionTitle?: string) => void;
  onRetry: () => void;
  genError: string | null;
  saveError: string | null;
  saving: boolean;
  desktop: boolean;
}) {
  const family = inkById(draft.inkId);
  const theme = draft.themeId ? themeById(draft.themeId) : null;
  const [collections, setCollections] = useState<any[]>([]);
  const [selectedCol, setSelectedCol] = useState<string | null>(null);
  const [creatingNew, setCreatingNew] = useState(false);
  const [newColTitle, setNewColTitle] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    fetchCollections().then((cols) => {
      setCollections(cols);
      if (cols.length > 0) setSelectedCol(cols[0].id);
    }).catch(() => {});
  }, []);

  useEffect(() => {
    if (saveError) setSaved(false);
  }, [saveError]);

  const handleSave = () => {
    if (creatingNew && newColTitle.trim()) {
      setSaved(true);
      onSave(undefined, newColTitle.trim());
    } else if (selectedCol) {
      setSaved(true);
      onSave(selectedCol);
    }
  };

  if (genError) {
    return (
      <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 16, padding: 48, textAlign: "center" }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 24, color: T.ink }}>Something went wrong</div>
        <div style={{ fontFamily: "var(--font-body)", fontSize: 13, color: T.inkFaint, maxWidth: 320 }}>{genError}</div>
        <button onClick={onRetry} style={{ marginTop: 16, background: family.color, color: T.base, border: "none", borderRadius: 2, padding: "12px 32px", fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.12em", cursor: "pointer" }}>
          Try Again
        </button>
      </div>
    );
  }

  const stampImage = draft.finalImageUrl ? (
    <div style={{ maxWidth: 280, width: "100%", boxShadow: "var(--shadow-stamp)" }}>
      <img src={draft.finalImageUrl} alt={draft.labels.subject} style={{ width: "100%", display: "block" }} />
    </div>
  ) : null;

  const canSave = creatingNew ? newColTitle.trim().length > 0 : !!selectedCol;

  const saveSection = (
    <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
      <div style={{ marginBottom: 4 }}>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 9, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.24em", color: T.inkFaint, display: "block", marginBottom: 10 }}>Save to</span>

        {collections.map((c: any) => (
          <button key={c.id} onClick={() => { setSelectedCol(c.id); setCreatingNew(false); }}
            style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", textAlign: "left", padding: "11px 14px", marginBottom: 6, border: !creatingNew && selectedCol === c.id ? `1.5px solid ${family.color}60` : `1.5px solid ${T.border}`, borderRadius: 2, background: !creatingNew && selectedCol === c.id ? `${family.color}0D` : "transparent", cursor: "pointer", fontFamily: "var(--font-body)", fontSize: 13, color: T.ink }}>
            <div style={{ width: 16, height: 16, borderRadius: "50%", border: !creatingNew && selectedCol === c.id ? "none" : `1.5px solid ${T.border}`, background: !creatingNew && selectedCol === c.id ? family.color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              {!creatingNew && selectedCol === c.id && <svg width="9" height="7" viewBox="0 0 9 7" fill="none"><polyline points="1 3.5 3.5 6 8 1" stroke="#F7F2E9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>}
            </div>
            {c.title}
          </button>
        ))}

        {/* Create new collection option */}
        <button onClick={() => setCreatingNew(true)}
          style={{ display: "flex", alignItems: "center", gap: 10, width: "100%", textAlign: "left", padding: "11px 14px", marginBottom: 6, border: creatingNew ? `1.5px solid ${family.color}60` : `1.5px dashed ${T.border}`, borderRadius: 2, background: creatingNew ? `${family.color}0D` : "transparent", cursor: "pointer", fontFamily: "var(--font-body)", fontSize: 13, color: creatingNew ? T.ink : T.inkFaint }}>
          <div style={{ width: 16, height: 16, borderRadius: "50%", border: creatingNew ? "none" : `1.5px dashed ${T.border}`, background: creatingNew ? family.color : "transparent", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            {creatingNew ? <svg width="9" height="7" viewBox="0 0 9 7" fill="none"><polyline points="1 3.5 3.5 6 8 1" stroke="#F7F2E9" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
              : <svg width="8" height="8" viewBox="0 0 8 8" fill="none"><line x1="4" y1="1" x2="4" y2="7" stroke={T.inkFaint} strokeWidth="1.3" strokeLinecap="round" /><line x1="1" y1="4" x2="7" y2="4" stroke={T.inkFaint} strokeWidth="1.3" strokeLinecap="round" /></svg>}
          </div>
          New Collection
        </button>

        {creatingNew && (
          <input
            type="text" value={newColTitle} onChange={(e) => setNewColTitle(e.target.value)} autoFocus
            placeholder="Collection name…"
            onKeyDown={(e) => e.key === "Enter" && canSave && handleSave()}
            style={{ display: "block", width: "100%", marginTop: 4, marginBottom: 6, padding: "10px 14px", background: T.baseDeep, border: `1.5px solid ${T.borderFaint}`, borderRadius: 2, fontFamily: "var(--font-display)", fontSize: 16, fontStyle: "italic", color: T.ink, boxSizing: "border-box" }}
          />
        )}
      </div>

      {saveError && (
        <div style={{ padding: "10px 14px", background: "#B5481E0D", border: "1.5px solid #B5481E40", borderRadius: 2 }}>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 12, color: "#B5481E", lineHeight: 1.5 }}>
            {saveError} — your stamp is safe, please try saving again.
          </span>
        </div>
      )}

      {saved && !saveError ? (
        <div style={{ height: 54, borderRadius: 2, background: `${family.color}14`, border: `1.5px solid ${family.color}38`, display: "flex", alignItems: "center", justifyContent: "center", gap: 10 }}>
          <svg width="19" height="14" viewBox="0 0 19 14" fill="none"><polyline points="1.5 7 7 12.5 17.5 1.5" stroke={family.color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.12em", color: family.color }}>Saved!</span>
        </div>
      ) : !saved ? (
        <button onClick={handleSave} disabled={saving || !canSave}
          style={{ height: 54, width: "100%", border: "none", borderRadius: 2, background: canSave ? family.color : T.border, color: canSave ? T.base : T.inkFaint, fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.12em", cursor: canSave && !saving ? "pointer" : "default", opacity: saving ? 0.6 : 1, boxShadow: canSave ? `0 3px 0 ${family.shadow}` : "none" }}>
          {saving ? "Saving…" : creatingNew ? "Create Collection & Save" : "Save to Collection"}
        </button>
      ) : null}

      <button onClick={onRetry} style={{ height: 46, width: "100%", borderRadius: 2, background: "transparent", border: `1.5px solid ${T.border}`, color: T.inkMuted, fontFamily: "var(--font-body)", fontSize: 13, cursor: "pointer" }}>
        ← Regenerate Stamp
      </button>
    </div>
  );

  if (desktop) {
    return (
      <div style={{ flex: 1, display: "flex", height: "100%", overflow: "hidden" }}>
        <div style={{ width: "44%", borderRight: `1px solid ${T.borderFaint}`, background: T.baseDeep, display: "flex", alignItems: "center", justifyContent: "center", padding: 48 }}>
          <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
            {stampImage}
            <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: family.color }} />
              <span style={{ fontFamily: "var(--font-body)", fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.18em", color: family.color }}>{family.label}</span>
              {theme && <>
                <div style={{ width: 1, height: 11, background: T.border, opacity: 0.55 }} />
                <span style={{ fontFamily: "var(--font-body)", fontSize: 10, color: T.inkFaint }}>{theme.name}</span>
              </>}
            </div>
          </div>
        </div>
        <div style={{ flex: 1, padding: "48px 52px", overflowY: "auto", display: "flex", flexDirection: "column" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 36, color: T.ink, letterSpacing: "-0.02em", marginBottom: 24 }}>Your Stamp is Ready</h2>
          {saveSection}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%", background: T.base }}>
      <div style={{ height: 44, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", borderBottom: `1px solid ${T.borderFaint}` }}>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.22em", color: T.inkFaint }}>Your Stamp</span>
      </div>
      <div className="scroller" style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px 24px 16px" }}>
          {stampImage}
        </div>
        <PerfDivider />
        <div style={{ padding: "20px 24px 32px" }}>
          {saveSection}
        </div>
      </div>
    </div>
  );
}

/* ─── Main Create Page ────────────────────────────────────────────────── */

export default function CreatePage() {
  const router = useRouter();
  const desktop = useIsDesktop();
  const [step, setStep] = useState<Step>("upload");
  const [draft, setDraft] = useState<Draft>(emptyDraft());
  const [genError, setGenError] = useState<string | null>(null);
  const [saveError, setSaveError] = useState<string | null>(null);
  const [saving, setSaving] = useState(false);

  const handlePhotoPicked = async (blobUrl: string) => {
    setDraft((d) => ({ ...d, photoUrl: blobUrl }));
    setStep(desktop ? "configure" : "preview");
  };

  const handleGenerate = async () => {
    setStep("generating");
    setGenError(null);
    try {
      let photoData = draft.photoDataUrl;
      if (!photoData && draft.photoUrl) {
        photoData = await prepareImage(draft.photoUrl);
        setDraft((d) => ({ ...d, photoDataUrl: photoData }));
      }
      if (!photoData) {
        setGenError("No photo available");
        setStep("result");
        return;
      }
      const finalImageUrl = await generateStamp({
        image: photoData,
        inkFamily: draft.inkId,
        themeId: draft.themeId || "japanese",
        labels: draft.labels,
      });
      setDraft((d) => ({ ...d, finalImageUrl }));
      setStep("result");
    } catch (err: any) {
      setGenError(err.message || "Generation failed");
      setStep("result");
    }
  };

  const handleSave = async (collectionId?: string, newCollectionTitle?: string) => {
    if (!draft.finalImageUrl) return;
    setSaving(true);
    setSaveError(null);
    try {
      const result = await saveStamp({
        collectionId,
        newCollectionTitle,
        inkId: draft.inkId,
        themeId: draft.themeId || "japanese",
        sourceImageUrl: draft.photoDataUrl || undefined,
        finalImageUrl: draft.finalImageUrl,
        subject: draft.labels.subject || "Untitled",
        series: draft.labels.series,
        location: draft.labels.location,
        year: draft.labels.year,
      });
      setTimeout(() => {
        router.push(`/collection/${result.collectionId}`);
      }, 1200);
    } catch (err: any) {
      setSaveError(err.message || "Save failed");
      setSaving(false);
    }
  };

  const handleRetry = () => {
    setDraft((d) => ({ ...d, finalImageUrl: null }));
    setGenError(null);
    setSaveError(null);
    setStep("configure");
  };

  switch (step) {
    case "upload":
      return <UploadStep onPick={handlePhotoPicked} onClose={() => router.push("/")} desktop={desktop} />;
    case "preview":
      return <PreviewStep photoUrl={draft.photoUrl!} onConfirm={() => setStep("configure")} onBack={() => setStep("upload")} />;
    case "configure":
      return <ConfigureStep draft={draft} setDraft={setDraft} onGenerate={handleGenerate} onBack={() => setStep("upload")} desktop={desktop} />;
    case "generating":
      return <GeneratingStep ink={inkById(draft.inkId).color} />;
    case "result":
      return <ResultStep draft={draft} onSave={handleSave} onRetry={handleRetry} genError={genError} saveError={saveError} saving={saving} desktop={desktop} />;
  }
}
