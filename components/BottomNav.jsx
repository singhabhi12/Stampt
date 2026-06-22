"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { T } from "@/lib/stamp";
import { IconHome, IconGrid, IconUser, IconPlus } from "@/components/Icons";

const ACCENT = "#B5481E";

function Item({ id, icon, label, href, activeId }) {
  const isActive = activeId === id;
  return (
    <Link href={href} style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 3, cursor: "pointer", opacity: isActive ? 1 : 0.42, flex: 1, textDecoration: "none" }}>
      <span style={{ color: isActive ? ACCENT : T.ink, display: "flex" }}>{icon}</span>
      <span style={{ fontFamily: "var(--font-body)", fontSize: 9, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.14em", color: isActive ? ACCENT : T.inkMuted }}>{label}</span>
    </Link>
  );
}

export default function BottomNav() {
  const pathname = usePathname();
  const activeId =
    pathname === "/" ? "home" :
    pathname.startsWith("/stamps") ? "stamps" :
    pathname.startsWith("/profile") ? "profile" : "home";

  return (
    <div style={{ height: 80, background: T.base, borderTop: `1px solid ${T.borderFaint}`, display: "flex", alignItems: "flex-start", padding: "10px 0 0", flexShrink: 0, position: "relative" }}>
      <Item id="home" icon={<IconHome />} label="Home" href="/" activeId={activeId} />
      <Item id="stamps" icon={<IconGrid />} label="Stamps" href="/stamps" activeId={activeId} />

      <Link href="/create" style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 3, marginTop: -20, cursor: "pointer", textDecoration: "none" }}>
        <div style={{ width: 52, height: 52, borderRadius: "50%", background: ACCENT, display: "flex", alignItems: "center", justifyContent: "center", boxShadow: "0 4px 14px rgba(181,72,30,0.44)" }}>
          <IconPlus stroke="#F7F2E9" />
        </div>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 9, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.14em", color: ACCENT }}>Create</span>
      </Link>

      <Item id="profile" icon={<IconUser />} label="Profile" href="/profile" activeId={activeId} />
    </div>
  );
}
