import { SignIn } from "@clerk/nextjs";

export default function SignInPage() {
  return (
    <div style={{
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      minHeight: "100vh",
      background: "#F7F2E9",
    }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 32 }}>
        <div style={{ textAlign: "center" }}>
          <div style={{
            fontFamily: "var(--font-display)",
            fontSize: 42,
            letterSpacing: "-0.025em",
            color: "#1C1810",
            lineHeight: 1,
          }}>
            Stampt
          </div>
          <div style={{
            fontFamily: "var(--font-body)",
            fontSize: 13,
            color: "#8C7E6E",
            marginTop: 8,
            letterSpacing: "0.02em",
          }}>
            Turn photos into vintage stamps
          </div>
        </div>
        <SignIn />
      </div>
    </div>
  );
}
