import { useState } from "react";

const CAT_COLORS = {
  Behavioral: "#5e9eff",
  Technical: "#00e5a0",
  Situational: "#f5c542",
  "Role-Specific": "#c084fc",
};

export default function InterviewCard({ q, index }) {
  const [open, setOpen] = useState(false);
  const color = CAT_COLORS[q.category] || "#8892a4";
  return (
    <div style={{
      background: "#0a0d14",
      border: `1px solid ${open ? color + "44" : "#1e2433"}`,
      borderRadius: 12, overflow: "hidden", transition: "border-color 0.2s"
    }}>
      <div onClick={() => setOpen(!open)} style={{ padding: "16px 20px", cursor: "pointer", display: "flex", alignItems: "center", gap: 14 }}>
        <span style={{ fontFamily: "'DM Mono', monospace", fontSize: 12, color: "#3a4255", flexShrink: 0 }}>
          Q{String(index + 1).padStart(2, "0")}
        </span>
        <span style={{ flex: 1, fontSize: 14, color: "#c8d0e0", fontWeight: 500 }}>{q.question}</span>
        <span style={{ padding: "3px 10px", borderRadius: 20, fontSize: 11, background: color + "22", color, border: `1px solid ${color}44`, flexShrink: 0, fontFamily: "'DM Mono', monospace" }}>
          {q.category}
        </span>
        <span style={{ color: "#5e6a80", fontSize: 14, flexShrink: 0 }}>{open ? "▲" : "▼"}</span>
      </div>
      {open && (
        <div style={{ padding: "0 20px 20px", borderTop: "1px solid #1e2433" }}>
          <div style={{ paddingTop: 16, marginBottom: 12 }}>
            <div style={{ fontSize: 11, color, letterSpacing: 2, marginBottom: 8, fontFamily: "'DM Mono', monospace" }}>STRATEGY</div>
            <div style={{ fontSize: 13, color: "#8892a4", lineHeight: 1.7 }}>{q.tip}</div>
          </div>
          <div>
            <div style={{ fontSize: 11, color, letterSpacing: 2, marginBottom: 8, fontFamily: "'DM Mono', monospace" }}>KEY POINTS TO COVER</div>
            {q.key_points?.map((p, i) => (
              <div key={i} style={{ display: "flex", gap: 10, fontSize: 13, marginBottom: 6 }}>
                <span style={{ color }}>▸</span>
                <span style={{ color: "#8892a4" }}>{p}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
