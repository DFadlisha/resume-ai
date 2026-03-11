const STAGES = ["Parsing resume", "Matching keywords", "ATS scoring", "Rewriting"];

export default function AnalyzingPage({ stage = 0 }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", minHeight: "70vh", gap: 28 }}>
      <div style={{
        width: 60, height: 60, border: "3px solid #1e2433",
        borderTop: "3px solid #00e5a0", borderRadius: "50%",
        animation: "spin 1s linear infinite"
      }}/>
      <div style={{ textAlign: "center" }}>
        <div style={{ fontSize: 20, color: "#e8eaf0", fontWeight: 700, marginBottom: 8 }}>Analyzing your resume...</div>
        <div style={{ fontSize: 13, color: "#5e6a80" }}>Scanning keywords · Scoring ATS · Generating enhanced version</div>
      </div>
      <div style={{ display: "flex", gap: 8, flexWrap: "wrap", justifyContent: "center" }}>
        {STAGES.map((s, i) => (
          <div key={i} style={{
            padding: "6px 14px", borderRadius: 20, fontSize: 11,
            background: i <= stage ? "#00e5a022" : "#1e2433",
            color: i <= stage ? "#00e5a0" : "#5e6a80",
            border: `1px solid ${i <= stage ? "#00e5a044" : "transparent"}`,
            fontFamily: "'DM Mono', monospace", transition: "all 0.3s"
          }}>{s}</div>
        ))}
      </div>
    </div>
  );
}
