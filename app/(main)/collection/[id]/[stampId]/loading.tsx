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

export default function StampDetailLoading() {
  return (
    <>
      <style>{`@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }`}</style>
      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <div style={{ height: 44, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", borderBottom: `1px solid ${T.borderFaint}` }}>
          <Skel w={36} h={36} r={18} />
          <Skel w={38} h={12} />
          <div style={{ width: 36 }} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", padding: "24px 24px 16px" }}>
          <Skel w={280} h={350} />
          <div style={{ marginTop: 14 }}><Skel w={80} h={10} /></div>
        </div>
        <div style={{ height: 1, background: T.borderFaint, margin: "0 24px" }} />
        <div style={{ padding: "16px 24px 24px", display: "flex", flexDirection: "column", gap: 0 }}>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "10px 0", borderBottom: `1px solid ${T.borderFaint}` }}>
              <Skel w={50} h={11} />
              <Skel w={80} h={13} />
            </div>
          ))}
          <div style={{ display: "flex", gap: 12, marginTop: 20 }}>
            <Skel w="100%" h={46} />
            <Skel w="100%" h={46} />
          </div>
        </div>
      </div>
    </>
  );
}
