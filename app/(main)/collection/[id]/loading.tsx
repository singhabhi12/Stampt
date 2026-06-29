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

export default function CollectionLoading() {
  return (
    <>
      <style>{`@keyframes shimmer { 0% { background-position: 200% 0; } 100% { background-position: -200% 0; } }`}</style>
      <div style={{ display: "flex", flexDirection: "column", height: "100%" }}>
        <div style={{ height: 44, flexShrink: 0, display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 20px", borderBottom: `1px solid ${T.borderFaint}` }}>
          <Skel w={36} h={36} r={18} />
          <Skel w={48} h={12} />
          <div style={{ width: 36 }} />
        </div>
        <div style={{ padding: "20px 16px 16px" }}>
          <div style={{ marginBottom: 24 }}>
            <Skel w={60} h={10} />
            <div style={{ marginTop: 10 }}><Skel w={180} h={28} /></div>
            <div style={{ marginTop: 8 }}><Skel w={60} h={12} /></div>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px 12px" }}>
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <div key={i} style={{ background: T.baseStamp, borderRadius: 2, overflow: "hidden" }}>
                <div style={{ width: "100%", aspectRatio: "4/5", background: T.baseDeep }} />
                <div style={{ padding: "8px 10px 10px" }}>
                  <Skel w="65%" h={13} />
                  <div style={{ marginTop: 5 }}><Skel w={40} h={8} /></div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </>
  );
}
