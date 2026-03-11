const VARIANTS = {
  ghost:  { background: "transparent", border: "1px solid #1e2433", color: "#8892a4" },
  active: { background: "#1e2433", border: "1px solid #2a3245", color: "#e8eaf0" },
  green:  { background: "linear-gradient(135deg,#00e5a0,#00c47a)", color: "#0a0d14", fontWeight: 700, border: "none" },
  blue:   { background: "#5e9eff22", border: "1px solid #5e9eff44", color: "#5e9eff" },
  red:    { background: "#ff5a5a22", border: "1px solid #ff5a5a44", color: "#ff5a5a" },
};

export default function Btn({ onClick, children, variant = "ghost", style = {}, disabled }) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
      style={{
        padding: "9px 18px", borderRadius: 8, cursor: disabled ? "not-allowed" : "pointer",
        fontSize: 13, fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
        transition: "all 0.15s", border: "none", opacity: disabled ? 0.6 : 1,
        ...VARIANTS[variant], ...style
      }}
    >
      {children}
    </button>
  );
}
