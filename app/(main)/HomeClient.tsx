"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { T, inkById } from "@/lib/stamp";
import PerfDivider from "@/components/PerfDivider";
import BottomNav from "@/components/BottomNav";
import MiniStamp from "@/components/MiniStamp";
import { IconUser, IconPlus, IconX } from "@/components/Icons";

const TODAY = new Date().toLocaleDateString("en-GB", { weekday: "long", day: "numeric", month: "long" });

function AppHeader() {
  return (
    <div style={{ padding: "14px 20px 10px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
      <div>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 30, letterSpacing: "-0.025em", color: T.ink, lineHeight: 1 }}>Stampt</div>
        <div style={{ fontFamily: "var(--font-body)", fontSize: 11, color: T.inkFaint, letterSpacing: "0.02em", marginTop: 3 }}>{TODAY}</div>
      </div>
      <Link href="/profile" style={{ width: 36, height: 36, borderRadius: "50%", background: "#1C2B4A", display: "flex", alignItems: "center", justifyContent: "center", cursor: "pointer" }}>
        <IconUser stroke="#F7F2E9" width="20" height="20" />
      </Link>
    </div>
  );
}

function CollectionCard({ collection, desktop }: { collection: any; desktop?: boolean }) {
  const fam = inkById(collection.inkId);
  const [pressed, setPressed] = useState(false);
  const stampCount = collection.stamps?.length || 0;

  if (desktop) {
    return (
      <Link
        href={`/collection/${collection.id}`}
        onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
        style={{
          background: T.baseDeep, border: `1.5px solid ${T.border}`, borderRadius: 2,
          padding: 24, cursor: "pointer", textDecoration: "none", color: "inherit",
          display: "flex", flexDirection: "column", gap: 16,
          boxShadow: "0 4px 14px rgba(28,24,16,0.08)",
          transform: pressed ? "scale(0.98)" : "scale(1)",
          transition: "transform 80ms var(--ease-stamp)",
        }}
      >
        <div style={{ display: "flex", gap: 6, alignItems: "flex-start" }}>
          {(collection.stamps || []).slice(0, 4).map((s: any, i: number) => {
            const sInk = inkById(s.inkId).color;
            return (
              <div key={s.id} style={{
                flex: 1, background: T.baseStamp, aspectRatio: "4/5", position: "relative", overflow: "hidden",
                marginTop: i % 2 === 1 ? 8 : 0,
              }}>
                {s.finalImageUrl ? (
                  <img src={s.finalImageUrl} alt="" loading="lazy" style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }} />
                ) : (
                  <div style={{ position: "absolute", inset: 0, backgroundImage: `repeating-linear-gradient(${45 + i * 30}deg,${sInk} 0,${sInk} .5px,transparent 0,transparent 8px)`, opacity: 0.18 }} />
                )}
              </div>
            );
          })}
        </div>
        <div>
          <div style={{ display: "flex", alignItems: "flex-start", justifyContent: "space-between", marginBottom: 6 }}>
            <h2 style={{ fontFamily: "var(--font-display)", fontSize: 22, color: T.ink, letterSpacing: "-0.01em", lineHeight: 1.2 }}>{collection.title}</h2>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 10, color: T.inkFaint, letterSpacing: "0.08em", marginTop: 5 }}>{stampCount}</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
              <div style={{ width: 6, height: 6, background: fam.color, borderRadius: 1 }} />
              <span style={{ fontFamily: "var(--font-body)", fontSize: 11, color: T.inkFaint }}>{fam.label} · {collection.series || "Archive"}</span>
            </div>
          </div>
        </div>
        <div style={{ paddingTop: 12, borderTop: `1px solid ${T.border}`, display: "flex", justifyContent: "flex-end" }}>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.14em", color: T.inkMuted }}>Open Album →</span>
        </div>
      </Link>
    );
  }

  const coverStamp = (collection.stamps || []).find((s: any) => s.finalImageUrl);

  return (
    <Link
      href={`/collection/${collection.id}`}
      onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
      style={{ background: fam.color + "17", borderRadius: 3, overflow: "hidden", cursor: "pointer", transform: pressed ? "scale(0.964)" : "scale(1)", transition: "transform 80ms var(--ease-stamp)", userSelect: "none", textDecoration: "none", color: "inherit", display: "block" }}
    >
      <div style={{ padding: "12px 12px 4px", display: "flex", justifyContent: "center" }}>
        {coverStamp ? (
          <div style={{ width: 136, borderRadius: 2, overflow: "hidden", boxShadow: "var(--shadow-sm)" }}>
            <img src={coverStamp.finalImageUrl} alt={coverStamp.subject || ""} style={{ width: "100%", display: "block" }} loading="lazy" />
          </div>
        ) : (
          <MiniStamp inkId={collection.inkId} series={collection.series || "Archive"} denom={collection.stamps?.[0]?.denom || "1"} date={new Date(collection.createdAt).getFullYear().toString()} />
        )}
      </div>
      <div style={{ padding: "9px 12px 11px" }}>
        <div style={{ fontFamily: "var(--font-display)", fontSize: 15, lineHeight: 1.25, letterSpacing: "-0.01em", color: T.ink, marginBottom: 6 }}>{collection.title}</div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 9, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.20em", background: `${fam.color}18`, color: fam.color, border: `1px solid ${fam.color}2E`, borderRadius: 1, padding: "3px 7px" }}>{fam.label}</span>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 11, color: T.inkFaint }}>{stampCount} stamps</span>
        </div>
      </div>
    </Link>
  );
}

function EmptyHome() {
  const [pressed, setPressed] = useState(false);
  return (
    <div style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", padding: "0 36px 8px", gap: 28, textAlign: "center" }}>
      <div style={{ display: "flex", flexDirection: "column", gap: 12 }}>
        <h1 style={{ fontFamily: "var(--font-display)", fontSize: 28, lineHeight: 1.15, letterSpacing: "-0.02em", color: T.ink }}>Your first stamp<br />awaits.</h1>
        <p style={{ fontFamily: "var(--font-body)", fontSize: 14, lineHeight: 1.68, color: T.inkMuted }}>Photograph something that caught your eye — a door, a plant, a dish. We'll turn it into a stamp.</p>
      </div>
      <Link
        href="/create"
        onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
        style={{ width: "100%", maxWidth: 320, fontFamily: "var(--font-body)", fontSize: 13, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.10em", background: "#B5481E", color: T.base, border: "2px solid #B5481E", borderRadius: 2, padding: "15px 24px", lineHeight: 1, cursor: "pointer", boxShadow: pressed ? "none" : "0 3px 0 rgba(181,72,30,0.50)", transform: pressed ? "translateY(3px)" : "translateY(0)", transition: "transform 80ms, box-shadow 80ms", textDecoration: "none", textAlign: "center", display: "block" }}
      >
        Create My First Stamp
      </Link>
    </div>
  );
}

function NewCollectionDialog({ open, onClose }: { open: boolean; onClose: () => void }) {
  const router = useRouter();
  const [title, setTitle] = useState("");
  const [creating, setCreating] = useState(false);

  if (!open) return null;

  const handleCreate = async () => {
    if (!title.trim()) return;
    setCreating(true);
    try {
      const res = await fetch("/api/collections", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ title: title.trim() }),
      });
      if (!res.ok) throw new Error("Failed to create collection");
      const col = await res.json();
      router.push(`/collection/${col.id}`);
      router.refresh();
      onClose();
    } catch {
      setCreating(false);
    }
  };

  return (
    <div style={{ position: "fixed", inset: 0, zIndex: 100, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <div onClick={onClose} style={{ position: "absolute", inset: 0, background: "rgba(28,24,16,0.5)" }} />
      <div style={{ position: "relative", background: T.base, borderRadius: 4, padding: "28px 24px 24px", width: "90%", maxWidth: 380, boxShadow: "0 12px 40px rgba(28,24,16,0.25)" }}>
        <button onClick={onClose} style={{ position: "absolute", top: 12, right: 12, background: "none", border: "none", cursor: "pointer", color: T.inkFaint }}><IconX /></button>
        <h3 style={{ fontFamily: "var(--font-display)", fontSize: 22, color: T.ink, letterSpacing: "-0.01em", marginBottom: 16 }}>New Collection</h3>
        <label style={{ fontFamily: "var(--font-body)", fontSize: 9, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.24em", color: T.inkFaint }}>Collection Name</label>
        <input
          type="text" value={title} onChange={(e) => setTitle(e.target.value)} autoFocus
          placeholder="e.g. Kyoto, November"
          onKeyDown={(e) => e.key === "Enter" && handleCreate()}
          style={{ display: "block", width: "100%", marginTop: 8, marginBottom: 20, padding: "10px 0", background: "none", border: "none", borderBottom: `1.5px solid ${T.border}`, fontFamily: "var(--font-display)", fontSize: 18, fontStyle: "italic", color: T.ink, borderRadius: 0 }}
        />
        <button onClick={handleCreate} disabled={!title.trim() || creating}
          style={{ width: "100%", height: 48, border: "none", borderRadius: 2, background: title.trim() ? "#B5481E" : T.border, color: title.trim() ? T.base : T.inkFaint, fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.12em", cursor: title.trim() && !creating ? "pointer" : "default", boxShadow: title.trim() && !creating ? "0 3px 0 rgba(181,72,30,0.48)" : "none", display: "flex", alignItems: "center", justifyContent: "center", gap: 10, opacity: creating ? 0.85 : 1, transition: "opacity 150ms" }}>
          {creating && (
            <svg width="14" height="14" viewBox="0 0 16 16" style={{ animation: "spin 0.8s linear infinite" }}>
              <circle cx="8" cy="8" r="6" fill="none" stroke="rgba(247,242,233,0.3)" strokeWidth="2" />
              <path d="M8 2a6 6 0 014.24 1.76" fill="none" stroke="rgba(247,242,233,0.9)" strokeWidth="2" strokeLinecap="round" />
            </svg>
          )}
          {creating ? "Creating…" : "Create Collection"}
        </button>
      </div>
    </div>
  );
}

function NewCollectionCard({ onClick, desktop }: { onClick: () => void; desktop?: boolean }) {
  const [pressed, setPressed] = useState(false);

  if (desktop) {
    return (
      <div onClick={onClick}
        onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
        style={{ background: "transparent", border: `2px dashed ${T.border}`, borderRadius: 2, padding: 24, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 12, minHeight: 180, transform: pressed ? "scale(0.98)" : "scale(1)", transition: "transform 80ms" }}>
        <IconPlus size={28} stroke={T.inkFaint} strokeWidth="1.4" />
        <span style={{ fontFamily: "var(--font-body)", fontSize: 12, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.14em", color: T.inkFaint }}>New Collection</span>
      </div>
    );
  }

  return (
    <div onClick={onClick}
      onPointerDown={() => setPressed(true)} onPointerUp={() => setPressed(false)} onPointerLeave={() => setPressed(false)}
      style={{ background: "transparent", border: `2px dashed ${T.border}`, borderRadius: 3, cursor: "pointer", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 8, padding: "24px 12px", transform: pressed ? "scale(0.96)" : "scale(1)", transition: "transform 80ms" }}>
      <IconPlus size={22} stroke={T.inkFaint} strokeWidth="1.6" />
      <span style={{ fontFamily: "var(--font-body)", fontSize: 9, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.14em", color: T.inkFaint }}>New Collection</span>
    </div>
  );
}

export default function HomeClient({ collections }: { collections: any[] }) {
  const desktop = useIsDesktop();
  const totalStamps = collections.reduce((n: number, c: any) => n + (c.stamps?.length || 0), 0);
  const [showNewCol, setShowNewCol] = useState(false);

  if (desktop) {
    return (
      <>
        <NewCollectionDialog open={showNewCol} onClose={() => setShowNewCol(false)} />
        <div style={{ flex: 1, overflowY: "auto", padding: "52px 64px 80px" }}>
          <div style={{ display: "flex", alignItems: "flex-end", justifyContent: "space-between", marginBottom: 28 }}>
            <div>
              <span style={{ fontFamily: "var(--font-body)", fontSize: 10, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.26em", color: T.inkFaint, display: "block", marginBottom: 10 }}>Dashboard</span>
              <h1 style={{ fontFamily: "var(--font-display)", fontSize: 52, color: T.ink, letterSpacing: "-0.025em", lineHeight: 1 }}>Your Collections</h1>
            </div>
            <span style={{ fontFamily: "var(--font-mono)", fontSize: 11, color: T.inkFaint, letterSpacing: "0.08em" }}>{collections.length} collections · {totalStamps} stamps</span>
          </div>

          <PerfDivider height={18} />

          <div style={{ marginTop: 44 }}>
            {collections.length === 0 ? (
              <EmptyHome />
            ) : (
              <div className="grid-collections">
                {collections.map((c: any) => (
                  <CollectionCard key={c.id} collection={c} desktop />
                ))}
                <NewCollectionCard onClick={() => setShowNewCol(true)} desktop />
              </div>
            )}
          </div>
        </div>
      </>
    );
  }

  return (
    <>
      <NewCollectionDialog open={showNewCol} onClose={() => setShowNewCol(false)} />
      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <AppHeader />
        <PerfDivider />

        {collections.length === 0 ? (
          <EmptyHome />
        ) : (
          <>
            <div style={{ padding: "10px 20px 12px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
              <span style={{ fontFamily: "var(--font-body)", fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.20em", color: T.inkFaint }}>My Collections</span>
              <span style={{ fontFamily: "var(--font-body)", fontSize: 9.5, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.14em", background: "rgba(28,24,16,0.06)", color: T.inkMuted, borderRadius: 1, padding: "3px 8px", border: "1px solid rgba(28,24,16,0.09)" }}>{collections.length}</span>
            </div>
            <div className="scroller grid-collections" style={{ flex: 1, overflowY: "auto", padding: "0 16px 16px", alignContent: "start" }}>
              {collections.map((c: any) => (
                <CollectionCard key={c.id} collection={c} />
              ))}
              <NewCollectionCard onClick={() => setShowNewCol(true)} />
            </div>
          </>
        )}

        <BottomNav />
      </div>
    </>
  );
}
