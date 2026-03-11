const COLORS = { found: "#00e5a0", missing: "#ff5a5a", neutral: "#5e9eff" };

export default function Tag({ text, type }) {
  const c = COLORS[type] || "#8892a4";
  return (
    <span style={{
      display: "inline-block", padding: "3px 10px", borderRadius: 4, fontSize: 12,
      background: c + "22", color: c, border: `1px solid ${c}44`,
      margin: "3px", fontFamily: "'DM Mono', monospace"
    }}>{text}</span>
  );
}
