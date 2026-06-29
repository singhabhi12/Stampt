import { T } from "@/lib/stamp";

function Skel({ w, h, r = 2 }: { w: string | number; h: number; r?: number }) {
  return (
    <div style={{
      width: w, height: h, borderRadius: r,
      background: `linear-gradient(90deg, ${T.baseDeep} 25%, ${T.base} 50%, ${T.baseDeep} 75%)`,
      backgroundSize: "200% 100%",
      animation: "shimmer 1.4s ease infinite",
    }} />
  );
}

export default function MainLoading() {
  return (
    <>
      <style>{`@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }`}</style>
      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <div style={{ padding: "14px 20px 10px", display: "flex", alignItems: "center", justifyContent: "space-between", flexShrink: 0 }}>
          <div>
            <Skel w={100} h={28} />
            <div style={{ marginTop: 6 }}><Skel w={140} h={12} /></div>
          </div>
          <Skel w={36} h={36} r={18} />
        </div>
        <div style={{ height: 1, background: T.borderFaint, margin: "0 20px" }} />
        <div style={{ padding: "14px 20px 12px" }}><Skel w={120} h={12} /></div>
        <div style={{ padding: "0 16px", display: "grid", gridTemplateColumns: "1fr 1fr", gap: 11 }}>
          {[0, 1, 2, 3].map((i) => (
            <div key={i} style={{ background: T.baseDeep, borderRadius: 3, padding: "12px 12px 11px" }}>
              <Skel w="100%" h={140} />
              <div style={{ marginTop: 10 }}><Skel w="70%" h={14} /></div>
              <div style={{ marginTop: 8, display: "flex", justifyContent: "space-between" }}>
                <Skel w={50} h={16} r={1} />
                <Skel w={48} h={12} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </>
  );
}
