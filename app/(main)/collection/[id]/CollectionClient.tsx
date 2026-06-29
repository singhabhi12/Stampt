"use client";

import { useState } from "react";
import Link from "next/link";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { T, inkById, hatchFor } from "@/lib/stamp";
import PerfDivider from "@/components/PerfDivider";
import BottomNav from "@/components/BottomNav";
import { IconBack, IconPlus } from "@/components/Icons";

function StampCard({ stamp, collectionId }: { stamp: any; collectionId: string }) {
  const [pressed, setPressed] = useState(false);
  const ink = inkById(stamp.inkId).color;
  const hatch = hatchFor(stamp.id?.charCodeAt?.(0) || 0);

  return (
    <Link
      href={`/collection/${collectionId}/${stamp.id}`}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        display: "block", textDecoration: "none", color: "inherit",
        background: T.baseStamp, borderRadius: 2, overflow: "hidden",
        boxShadow: "var(--shadow-sm)",
        transform: pressed ? "scale(0.96)" : "scale(1)",
        transition: "transform 80ms var(--ease-stamp)",
        cursor: "pointer",
      }}
    >
      <div style={{ width: "100%", aspectRatio: "2/3", position: "relative", overflow: "hidden", background: T.baseDeep }}>
        {stamp.finalImageUrl ? (
          <img src={stamp.finalImageUrl} alt={stamp.subject} loading="lazy" style={{ width: "100%", height: "100%", objectFit: "contain", display: "block" }} />
        ) : (
          <div style={{
            position: "absolute", inset: 0,
            backgroundImage: `repeating-linear-gradient(${hatch.a1}deg,${ink} 0,${ink} .5px,transparent 0,transparent ${hatch.d}px)`,
            opacity: 0.18,
          }} />
        )}
      </div>
      <div style={{ padding: "8px 10px 10px" }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 13, color: T.ink, letterSpacing: "-0.01em", lineHeight: 1.2 }}>
          {stamp.subject || "Untitled"}
        </div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 8, color: T.inkFaint, letterSpacing: "0.08em", marginTop: 3 }}>
          {stamp.location || stamp.year || "—"}
        </div>
      </div>
    </Link>
  );
}

export default function CollectionClient({ collection }: { collection: any }) {
  const desktop = useIsDesktop();
  const fam = inkById(collection.inkId);
  const stampList = collection.stamps || [];

  const content = (
    <>
      <div style={{ marginBottom: 24 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 8 }}>
          <div style={{ width: 8, height: 8, background: fam.color, borderRadius: 1 }} />
          <span style={{ fontFamily: "var(--font-body)", fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.22em", color: fam.color }}>{fam.label} Ink</span>
        </div>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: desktop ? 42 : 28, color: T.ink, letterSpacing: "-0.02em", lineHeight: 1.1 }}>
          {collection.title}
        </h1>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: T.inkFaint, letterSpacing: "0.08em" }}>
          {stampList.length} {stampList.length === 1 ? "stamp" : "stamps"}
        </span>
      </div>

      {stampList.length === 0 ? (
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16, padding: "48px 0", textAlign: "center" }}>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: T.inkFaint }}>No stamps in this collection yet.</p>
          <Link href="/create" style={{
            fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.10em",
            background: fam.color, color: T.base, border: "none", borderRadius: 2, padding: "12px 24px",
            textDecoration: "none", display: "inline-flex", alignItems: "center", gap: 8,
          }}>
            <IconPlus size={12} /> Create Stamp
          </Link>
        </div>
      ) : (
        <div className="grid-stamps">
          {stampList.map((s: any) => (
            <StampCard key={s.id} stamp={s} collectionId={collection.id} />
          ))}
        </div>
      )}
    </>
  );

  if (desktop) {
    return (
      <div style={{ flex: 1, overflowY: "auto", padding: "48px 64px 80px" }}>
        {content}
      </div>
    );
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ height: 44, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", borderBottom: `1px solid ${T.borderFaint}` }}>
        <Link href="/" style={{ width: 36, height: 36, border: "none", borderRadius: "50%", background: "rgba(28,24,16,0.06)", color: T.inkMuted, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IconBack />
        </Link>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.22em", color: T.inkFaint }}>Album</span>
        <div style={{ width: 36 }} />
      </div>
      <div className="scroller" style={{ flex: 1, overflowY: "auto", padding: "20px 16px 16px" }}>
        {content}
      </div>
      <BottomNav />
    </div>
  );
}
