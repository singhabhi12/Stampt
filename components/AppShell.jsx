"use client";

import { useIsDesktop } from "@/hooks/useIsDesktop";
import DesktopSidebar from "@/components/DesktopSidebar";

function PerfSpine() {
  return (
    <div style={{
      width: 9, flexShrink: 0, background: "#1C1810",
      backgroundImage: "radial-gradient(circle at 50% 50%, #EDE5D0 3.5px, transparent 4px)",
      backgroundSize: "9px 16px", backgroundPosition: "center 8px", backgroundRepeat: "repeat-y",
    }} />
  );
}

/** @param {{ children: React.ReactNode, collections?: Array<{id: string, title: string, inkId: string}> }} props */
export default function AppShell({ children, collections = [] }) {
  const isDesktop = useIsDesktop();

  if (isDesktop) {
    return (
      <div className="app-desktop">
        <DesktopSidebar collections={collections} />
        <PerfSpine />
        <main className="app-main">
          {children}
        </main>
      </div>
    );
  }

  return (
    <div className="app-container">
      {children}
    </div>
  );
}
