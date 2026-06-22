"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { inkById } from "@/lib/stamp";
import { IconHome, IconPlus } from "@/components/Icons";

const S = {
  bg: "#1C1810",
  textDim: "rgba(247,242,233,0.32)",
  textMuted: "rgba(247,242,233,0.26)",
  divider: "rgba(247,242,233,0.07)",
};

function SidebarPerfStrip() {
  const edge = (pos) => ({
    position: "absolute", [pos]: -5, left: 0, right: 0, height: 10,
    backgroundImage: `radial-gradient(circle at 50% 50%, ${S.bg} 4.5px, transparent 5px)`,
    backgroundSize: "16px 10px", backgroundPosition: "8px 50%", backgroundRepeat: "repeat-x",
  });
  return (
    <div style={{ position: "relative", height: 14, background: "rgba(247,242,233,0.05)", flexShrink: 0 }}>
      <div style={edge("top")} /><div style={edge("bottom")} />
    </div>
  );
}

export default function DesktopSidebar({ collections = [] }) {
  const pathname = usePathname();
  const router = useRouter();
  const [showNewCol, setShowNewCol] = useState(false);
  const [newColTitle, setNewColTitle] = useState("");
  const [creating, setCreating] = useState(false);

  const handleCreateCollection = async () => {
    if (!newColTitle.trim()) return;
    setCreating(true);
    try {
      const res = await fetch("/api/collections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: newColTitle.trim() }),
      });
      if (!res.ok) throw new Error();
      const col = await res.json();
      setNewColTitle("");
      setShowNewCol(false);
      router.push(`/collection/${col.id}`);
      router.refresh();
    } catch {
      // ignore
    } finally {
      setCreating(false);
    }
  };
  const isHome = pathname === "/";

  const navBtn = (active) => ({
    display: "flex", alignItems: "center", gap: 10,
    width: "100%", textAlign: "left",
    padding: "9px 20px 9px 24px",
    border: "none",
    borderLeft: active ? "2px solid rgba(247,242,233,0.50)" : "2px solid transparent",
    background: active ? "rgba(247,242,233,0.06)" : "transparent",
    color: active ? "#F7F2E9" : S.textDim,
    fontFamily: "var(--font-body)", fontSize: 13, fontWeight: active ? 500 : 400,
    cursor: "pointer", textDecoration: "none",
    transition: "background 100ms, color 100ms",
  });

  return (
    <aside style={{
      width: 256, flexShrink: 0, background: S.bg,
      display: "flex", flexDirection: "column", height: "100vh",
      overflowY: "auto", borderRight: `1px solid ${S.divider}`,
    }}>
      <div style={{ padding: "28px 20px 20px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--font-display)", fontSize: 23, color: "#F7F2E9", letterSpacing: "-0.02em" }}>Stampt</span>
        <div style={{ width: 7, height: 7, background: "#B5481E", borderRadius: 1, flexShrink: 0 }} />
      </div>

      <SidebarPerfStrip />

      <div style={{ marginTop: 6 }}>
        <Link href="/" style={navBtn(isHome)}>
          <IconHome width="13" height="13" strokeWidth="1.8" />Home
        </Link>
      </div>

      <div style={{ padding: "18px 20px 8px", flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 9, fontWeight: 600, textTransform: "uppercase", letterSpacing: "0.26em", color: S.textMuted }}>Collections</span>
        <button onClick={() => setShowNewCol((v) => !v)}
          style={{ background: "none", border: "none", cursor: "pointer", padding: 2, display: "flex", alignItems: "center", justifyContent: "center", color: S.textDim, opacity: 0.7, transition: "opacity 100ms" }}
          onMouseEnter={(e) => e.currentTarget.style.opacity = "1"}
          onMouseLeave={(e) => e.currentTarget.style.opacity = "0.7"}
        >
          <IconPlus size={12} strokeWidth="2" />
        </button>
      </div>

      {showNewCol && (
        <div style={{ padding: "0 20px 8px", display: "flex", gap: 6 }}>
          <input
            type="text" value={newColTitle} onChange={(e) => setNewColTitle(e.target.value)} autoFocus
            placeholder="Collection name…"
            onKeyDown={(e) => { if (e.key === "Enter") handleCreateCollection(); if (e.key === "Escape") { setShowNewCol(false); setNewColTitle(""); } }}
            style={{ flex: 1, background: "rgba(247,242,233,0.06)", border: "1px solid rgba(247,242,233,0.10)", borderRadius: 2, padding: "7px 10px", fontFamily: "var(--font-body)", fontSize: 12, color: "#F7F2E9", outline: "none", minWidth: 0 }}
          />
          <button onClick={handleCreateCollection} disabled={!newColTitle.trim() || creating}
            style={{ background: newColTitle.trim() ? "#B5481E" : "rgba(247,242,233,0.08)", border: "none", borderRadius: 2, padding: "0 10px", cursor: newColTitle.trim() ? "pointer" : "default", display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
            <IconPlus size={12} strokeWidth="2.2" stroke={newColTitle.trim() ? "#F7F2E9" : "rgba(247,242,233,0.25)"} />
          </button>
        </div>
      )}

      {collections.map((c) => {
        const ink = inkById(c.inkId).color;
        const active = pathname === `/collection/${c.id}`;
        return (
          <Link key={c.id} href={`/collection/${c.id}`} style={navBtn(active)}>
            <span style={{ display: "inline-block", width: 6, height: 6, background: ink, borderRadius: 1, flexShrink: 0 }} />
            {c.title}
          </Link>
        );
      })}

      <div style={{ flex: 1 }} />

      <SidebarPerfStrip />

      <div style={{ padding: "14px 20px 24px", flexShrink: 0 }}>
        <Link
          href="/create"
          style={{
            width: "100%", background: "#B5481E", color: "#F7F2E9",
            border: "none", borderRadius: 2,
            padding: "14px 20px",
            fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 500,
            textTransform: "uppercase", letterSpacing: "0.14em",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
            cursor: "pointer", textDecoration: "none",
            boxShadow: "0 4px 0 rgba(181,72,30,0.5)",
          }}
        >
          <IconPlus size={11} strokeWidth="2.2" />New Stamp
        </Link>
      </div>
    </aside>
  );
}
