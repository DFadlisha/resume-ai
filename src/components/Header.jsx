import Btn from "./Btn";
import ProviderSwitcher from "./ProviderSwitcher";

export default function Header({ onReset, showReset }) {
  return (
    <div style={{
      borderBottom: "1px solid #1e2433", padding: "14px 28px",
      display: "flex", alignItems: "center", justifyContent: "space-between",
      background: "#0d1018", position: "sticky", top: 0, zIndex: 100,
      flexWrap: "wrap", gap: 12
    }}>
      {/* Logo */}
      <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
        <div style={{
          width: 34, height: 34, background: "linear-gradient(135deg,#00e5a0,#00b87a)",
          borderRadius: 8, display: "flex", alignItems: "center",
          justifyContent: "center", fontSize: 16, fontWeight: 900, color: "#0a0d14"
        }}>R</div>
        <div>
          <span style={{ fontSize: 16, fontWeight: 900, color: "#e8eaf0" }}>RESUME</span>
          <span style={{ fontSize: 16, fontWeight: 500, color: "#00e5a0", fontFamily: "'DM Mono', monospace" }}>.AI</span>
        </div>
      </div>

      {/* Model badge (center) */}
      <ProviderSwitcher />

      {/* Right side */}
      <div style={{ minWidth: 120, display: "flex", justifyContent: "flex-end" }}>
        {showReset && <Btn onClick={onReset} variant="ghost">← New Resume</Btn>}
      </div>
    </div>
  );
}
