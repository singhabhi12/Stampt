"use client";

import { useState } from "react";
import Link from "next/link";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { T, inkById, hatchFor } from "@/lib/stamp";
import PerfDivider from "@/components/PerfDivider";
import BottomNav from "@/components/BottomNav";
import { IconBack } from "@/components/Icons";

function StampThumbCard({ stamp }: { stamp: any }) {
  const [pressed, setPressed] = useState(false);
  const ink = inkById(stamp.inkId).color;
  const hatch = hatchFor(stamp.id?.charCodeAt?.(0) || 0);

  return (
    <Link
      href={`/collection/${stamp.collectionId}/${stamp.id}`}
      onPointerDown={() => setPressed(true)}
      onPointerUp={() => setPressed(false)}
      onPointerLeave={() => setPressed(false)}
      style={{
        display: "block", textDecoration: "none", color: "inherit",
        background: T.baseStamp, borderRadius: 2, overflow: "hidden",
        boxShadow: "var(--shadow-sm)",
        transform: pressed ? "scale(0.96)" : "scale(1)",
        transition: "transform 80ms var(--ease-stamp)",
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
        <div style={{ fontFamily: "var(--font-display)", fontSize: 13, color: T.ink, letterSpacing: "-0.01em" }}>{stamp.subject || "Untitled"}</div>
        <div style={{ fontFamily: "var(--font-mono)", fontSize: 8, color: T.inkFaint, letterSpacing: "0.08em", marginTop: 2 }}>{stamp.location || stamp.year || "—"}</div>
      </div>
    </Link>
  );
}

export default function StampsGalleryClient({ stamps }: { stamps: any[] }) {
  const desktop = useIsDesktop();

  const content = (
    <>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: desktop ? 42 : 24, color: T.ink, letterSpacing: "-0.02em" }}>All Stamps</h1>
        <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: T.inkFaint, letterSpacing: "0.08em" }}>{stamps.length} total</span>
      </div>

      {stamps.length === 0 ? (
        <div style={{ textAlign: "center", padding: "48px 0" }}>
          <p style={{ fontFamily: "var(--font-body)", fontSize: 14, color: T.inkFaint }}>No stamps yet. Create your first one!</p>
          <Link href="/create" style={{
            display: "inline-block", marginTop: 16,
            fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.10em",
            background: "#B5481E", color: T.base, padding: "12px 24px", borderRadius: 2, textDecoration: "none",
          }}>
            Create Stamp
          </Link>
        </div>
      ) : (
        <div className="grid-stamps">
          {stamps.map((s: any) => (
            <StampThumbCard key={s.id} stamp={s} />
          ))}
        </div>
      )}
    </>
  );

  if (desktop) {
    return <div style={{ flex: 1, overflowY: "auto", padding: "48px 64px 80px" }}>{content}</div>;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ height: 44, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "center", borderBottom: `1px solid ${T.borderFaint}` }}>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.22em", color: T.inkFaint }}>All Stamps</span>
      </div>
      <div className="scroller" style={{ flex: 1, overflowY: "auto", padding: "16px" }}>
        {content}
      </div>
      <BottomNav />
    </div>
  );
}
