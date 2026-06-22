"use client";

import { UserButton } from "@clerk/nextjs";
import { useIsDesktop } from "@/hooks/useIsDesktop";
import { T } from "@/lib/stamp";
import PerfDivider from "@/components/PerfDivider";
import BottomNav from "@/components/BottomNav";
import { IconBack } from "@/components/Icons";
import Link from "next/link";

function StatRow({ label, value }: { label: string; value: string | number }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", padding: "12px 0", borderBottom: `1px solid ${T.borderFaint}` }}>
      <span style={{ fontFamily: "var(--font-body)", fontSize: 11, color: T.inkFaint, textTransform: "uppercase", letterSpacing: "0.14em" }}>{label}</span>
      <span style={{ fontFamily: "var(--font-mono)", fontSize: 14, color: T.ink }}>{value}</span>
    </div>
  );
}

export default function ProfileClient({
  email,
  displayName,
  collectionCount,
  stampCount,
}: {
  email: string;
  displayName: string;
  collectionCount: number;
  stampCount: number;
}) {
  const desktop = useIsDesktop();

  const content = (
    <div style={{ padding: desktop ? "48px 64px" : "24px 24px" }}>
      <div style={{ display: "flex", alignItems: "center", gap: 20, marginBottom: 32 }}>
        <UserButton afterSignOutUrl="/sign-in" appearance={{ elements: { avatarBox: { width: 56, height: 56 } } }} />
        <div>
          <h1 style={{ fontFamily: "var(--font-display)", fontSize: desktop ? 32 : 24, color: T.ink, letterSpacing: "-0.02em" }}>{displayName}</h1>
          <span style={{ fontFamily: "var(--font-body)", fontSize: 12, color: T.inkFaint }}>{email}</span>
        </div>
      </div>

      <PerfDivider />

      <div style={{ marginTop: 24 }}>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 9, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.24em", color: T.inkFaint }}>Archive Stats</span>
        <StatRow label="Collections" value={collectionCount} />
        <StatRow label="Total Stamps" value={stampCount} />
      </div>
    </div>
  );

  if (desktop) {
    return <div style={{ flex: 1, overflowY: "auto" }}>{content}</div>;
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
      <div style={{ height: 44, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", borderBottom: `1px solid ${T.borderFaint}` }}>
        <Link href="/" style={{ width: 36, height: 36, border: "none", borderRadius: "50%", background: "rgba(28,24,16,0.06)", color: T.inkMuted, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
          <IconBack />
        </Link>
        <span style={{ fontFamily: "var(--font-body)", fontSize: 11, fontWeight: 500, textTransform: "uppercase", letterSpacing: "0.22em", color: T.inkFaint }}>Profile</span>
        <div style={{ width: 36 }} />
      </div>
      <div className="scroller" style={{ flex: 1, overflowY: "auto" }}>
        {content}
      </div>
      <BottomNav />
    </div>
  );
}
