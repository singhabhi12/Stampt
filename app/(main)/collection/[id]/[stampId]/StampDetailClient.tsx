"use client";

import { useState } from "react";
import Link from "next/link";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { T, inkById, themeById } from "@/lib/stamp";
import PerfDivider from "@/components/PerfDivider";
import BottomNav from "@/components/BottomNav";
import { IconBack, IconDownload, IconShareNav, IconCheck } from "@/components/Icons";

function Spinner({ size = 16, color = "currentColor" }: { size?: number; color?: string }) {
  return (
    <svg width={size} height={size} viewBox="0 0 16 16" style={{ animation: "spin 0.8s linear infinite" }}>
      <circle cx="8" cy="8" r="6" fill="none" stroke={`${color}33`} strokeWidth="2" />
      <path d="M8 2a6 6 0 014.24 1.76" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

function MetaRow({ label, value }: { label: string; value: string }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "10px 0", borderBottom: `1px solid ${T.borderFaint}` }}>
      <span style={{ fontFamily: "var(--font-body)", fontSize: 11, color: T.inkFaint, textTransform: "uppercase", letterSpacing: "0.14em" }}>{label}</span>
      <span style={{ fontFamily: "var(--font-body)", fontSize: 13, color: T.ink }}>{value}</span>
    </div>
  );
}

export default function StampDetailClient({ stamp, collectionId }: { stamp: any; collectionId: string }) {
  const desktop = useIsDesktop();
  const family = inkById(stamp.inkId);
  const theme = themeById(stamp.themeId);
  const ink = family.color;
  const [downloading, setDownloading] = useState(false);
  const [sharing, setSharing] = useState(false);
  const [shareResult, setShareResult] = useState<"copied" | null>(null);

  const handleDownload = async () => {
    if (!stamp.finalImageUrl || downloading) return;
    setDownloading(true);
    try {
      const res = await fetch(stamp.finalImageUrl);
      const blob = await res.blob();
      const url = URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = `stampt-${stamp.subject || "stamp"}.png`;
      a.click();
      URL.revokeObjectURL(url);
    } catch {
      const a = document.createElement("a");
      a.href = stamp.finalImageUrl;
      a.download = `stampt-${stamp.subject || "stamp"}.png`;
      a.click();
    }
    setDownloading(false);
  };

  const handleShare = async () => {
    if (!stamp.finalImageUrl || sharing) return;
    setSharing(true);
    try {
      const res = await fetch(stamp.finalImageUrl);
      const blob = await res.blob();
      const file = new File([blob], `stampt-${stamp.subject || "stamp"}.png`, { type: "image/png" });

      if (typeof navigator !== "undefined" && navigator.share && navigator.canShare?.({ files: [file] })) {
        await navigator.share({
          title: `Stampt — ${stamp.subject || "Stamp"}`,
          text: stamp.subject ? `Check out my stamp: ${stamp.subject}` : "Check out my stamp!",
          files: [file],
        });
      } else if (typeof navigator !== "undefined" && navigator.share) {
        await navigator.share({
          title: `Stampt — ${stamp.subject || "Stamp"}`,
          text: stamp.subject ? `Check out my stamp: ${stamp.subject}` : "Check out my stamp!",
          url: window.location.href,
        });
      } else {
        await navigator.clipboard.writeText(window.location.href);
        setShareResult("copied");
        setTimeout(() => setShareResult(null), 2000);
      }
    } catch (err: any) {
      if (err?.name !== "AbortError") {
        try {
          await navigator.clipboard.writeText(window.location.href);
          setShareResult("copied");
          setTimeout(() => setShareResult(null), 2000);
        } catch {}
      }
    }
    setSharing(false);
  };

  const stampImage = stamp.finalImageUrl ? (
    <div style={{ maxWidth: 280, width: "100%", boxShadow: "var(--shadow-stamp)" }}>
      <img src={stamp.finalImageUrl} alt={stamp.subject} style={{ width: "100%", display: "block" }} />
    </div>
  ) : (
    <div style={{ width: 208, height: 333, background: T.baseStamp, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "var(--shadow-stamp)" }}>
      <span style={{ fontFamily: "var(--font-body)", fontSize: 11, color: T.inkFaint }}>No image</span>
    </div>
  );

  const meta = (
    <div style={{ display: "flex", flexDirection: "column", gap: 0 }}>
      <MetaRow label="Subject" value={stamp.subject || "Untitled"} />
      <MetaRow label="Series" value={stamp.series || "—"} />
      <MetaRow label="Location" value={stamp.location || "—"} />
      <MetaRow label="Year" value={stamp.year || "—"} />
      <MetaRow label="Ink" value={family.label} />
      <MetaRow label="Frame" value={theme?.name || "—"} />
    </div>
  );

  const actions = (
    <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
      <button onClick={handleDownload} disabled={downloading} style={{
        flex: 1, height: 46, border: `1.5px solid ${T.border}`, borderRadius: 2, background: "transparent",
        color: T.inkMuted, fontFamily: "var(--font-body)", fontSize: 12, cursor: downloading ? "default" : "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8, opacity: downloading ? 0.6 : 1,
        transition: "opacity 150ms",
      }}>
        {downloading ? <Spinner size={14} color={T.inkMuted} /> : <IconDownload />}
        {downloading ? "Saving…" : "Download"}
      </button>
      <button onClick={handleShare} disabled={sharing} style={{
        flex: 1, height: 46, border: `1.5px solid ${shareResult === "copied" ? ink : T.border}`, borderRadius: 2,
        background: shareResult === "copied" ? `${ink}12` : "transparent",
        color: shareResult === "copied" ? ink : T.inkMuted,
        fontFamily: "var(--font-body)", fontSize: 12, cursor: sharing ? "default" : "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8, opacity: sharing ? 0.6 : 1,
        transition: "opacity 150ms, border-color 200ms, background 200ms, color 200ms",
      }}>
        {sharing ? <Spinner size={14} color={T.inkMuted} /> : shareResult === "copied" ? <IconCheck /> : <IconShareNav />}
        {sharing ? "Sharing…" : shareResult === "copied" ? "Link Copied!" : "Share"}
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
              <div style={{ width: 7, height: 7, borderRadius: "50%", background: ink }} />
              <span style={{ fontFamily: "var(--font-body)", fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.18em", color: ink }}>{family.label}</span>
              <div style={{ width: 1, height: 11, background: T.border, opacity: 0.55 }} />
              <span style={{ fontFamily: "var(--font-body)", fontSize: 10, letterSpacing: "0.02em", color: T.inkFaint }}>{theme?.name || "—"}</span>
            </div>
          </div>
        </div>
        <div style={{ flex: 1, padding: "48px 52px", overflowY: "auto" }}>
          <h2 style={{ fontFamily: "var(--font-display)", fontSize: 36, color: T.ink, letterSpacing: "-0.02em", marginBottom: 24 }}>{stamp.subject || "Untitled"}</h2>
          {meta}
          {actions}
        </div>
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ height: 44, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", borderBottom: `1px solid ${T.borderFaint}` }}>
        <Link href={`/collection/${collectionId}`} style={{ width: 36, height: 36, border: "none", borderRadius: "50%", background: "rgba(28,24,16,0.06)", color: T.inkMuted, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IconBack />
        </Link>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.22em", color: T.inkFaint }}>Detail</span>
        <div style={{ width: 36 }} />
      </div>
      <div className="scroller" style={{ flex: 1, overflowY: "auto" }}>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px 24px 16px" }}>
          {stampImage}
          <div style={{ marginTop: 14, display: "flex", alignItems: "center", gap: 9 }}>
            <div style={{ width: 7, height: 7, borderRadius: "50%", background: ink }} />
            <span style={{ fontFamily: "var(--font-body)", fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.18em", color: ink }}>{family.label}</span>
          </div>
        </div>
        <PerfDivider />
        <div style={{ padding: "16px 24px 24px" }}>
          {meta}
          {actions}
        </div>
      </div>
      <BottomNav />
    </div>
  );
}
