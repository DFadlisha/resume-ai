export default function ProviderSwitcher() {
  return (
    <div style={{
      display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap"
    }}>
      {/* Model Badge */}
      <div style={{
        display: "flex", background: "#0a0d14", border: "1px solid #1e2433",
        borderRadius: 8, overflow: "hidden"
      }}>
        <div style={{
          padding: "7px 16px", border: "none",
          fontSize: 12, fontWeight: 600, fontFamily: "'DM Mono', monospace",
          background: "#4285f422",
          color: "#4285f4",
          letterSpacing: 1,
          display: "flex", alignItems: "center", gap: 6,
        }}>
          ✦ GEMINI 2.5 FLASH
        </div>
      </div>

      {/* Status dot */}
      <div style={{ display: "flex", alignItems: "center", gap: 5 }}>
        <div style={{
          width: 6, height: 6, borderRadius: "50%",
          background: "#4285f4",
          boxShadow: "0 0 6px #4285f4"
        }}/>
        <span style={{ fontSize: 11, color: "#3a4255", fontFamily: "'DM Mono', monospace" }}>
          CLOUD
        </span>
      </div>
    </div>
  );
}
