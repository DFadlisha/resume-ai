import { useState } from "react";
import Btn from "../components/Btn";
import SectionLabel from "../components/SectionLabel";
import ScoreRing from "../components/ScoreRing";
import { callClaude, parseJSON } from "../utils/claude";

export default function EnhancedResumeTab({ enhanced, original, jobDesc }) {
  const [view, setView] = useState("enhanced");
  const [edited, setEdited] = useState(enhanced);
  const [rescoring, setRescoring] = useState(false);
  const [rescore, setRescore] = useState(null);

  const ai = (messages, system) => callClaude(messages, system, 4000);

  const rescoreResume = async () => {
    setRescoring(true);
    try {
      const raw = await ai([{ role: "user", content: `Score this edited resume vs job description. Return ONLY valid JSON, no markdown.\n\nEDITED RESUME: ${edited}\nJOB DESCRIPTION: ${jobDesc}\n\nJSON: {"ats_score":<0-100>,"keyword_match_pct":<0-100>,"format_score":<0-100>,"overall_grade":"<A+|A|B+|B|C|D>","improvements":["...","..."],"remaining_gaps":["...","..."]}` }], "You are an ATS expert. Return only JSON.");
      setRescore(parseJSON(raw));
    } catch (e) { console.error(e); }
    setRescoring(false);
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <div>
          <SectionLabel>AI-ENHANCED RESUME</SectionLabel>
          <div style={{ fontSize: 13, color: "#5e6a80" }}>Optimized for ATS & this role. Edit below then re-score.</div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Btn onClick={() => setView("original")} variant={view === "original" ? "active" : "ghost"}>Original</Btn>
          <Btn onClick={() => setView("enhanced")} variant={view === "enhanced" ? "active" : "ghost"}>✨ Enhanced</Btn>
          <Btn onClick={() => navigator.clipboard.writeText(edited)} variant="green">Copy</Btn>
        </div>
      </div>
      <textarea value={view === "enhanced" ? edited : original} onChange={e => { if (view === "enhanced") setEdited(e.target.value); }} readOnly={view === "original"} style={{ width: "100%", minHeight: 420, background: "#060810", border: "1px solid #1e2433", borderRadius: 10, padding: 20, color: "#c8d0e0", fontSize: 13, lineHeight: 1.8, resize: "vertical", boxSizing: "border-box", fontFamily: "'DM Sans', sans-serif" }}/>
      {view === "enhanced" && (
        <div style={{ marginTop: 16 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <Btn onClick={rescoreResume} variant="blue" disabled={rescoring}>{rescoring ? "⏳ Rescoring..." : "🔄 Re-score My Edits"}</Btn>
            <span style={{ fontSize: 12, color: "#3a4255" }}>Edit the resume above, then click to get your new ATS score</span>
          </div>
          {rescore && (
            <div style={{ marginTop: 16, background: "#0a0f1a", border: "1px solid #5e9eff22", borderRadius: 10, padding: 20 }}>
              <SectionLabel color="#5e9eff">RESCORE RESULTS</SectionLabel>
              <div style={{ display: "flex", gap: 28, marginBottom: 16, flexWrap: "wrap", alignItems: "center" }}>
                <ScoreRing score={rescore.ats_score} size={90} label="New ATS"/>
                <ScoreRing score={rescore.keyword_match_pct} size={90} label="Keywords"/>
                <ScoreRing score={rescore.format_score} size={90} label="Format"/>
                <div>
                  <div style={{ fontSize: 11, color: "#5e9eff", letterSpacing: 2, marginBottom: 6, fontFamily: "'DM Mono', monospace" }}>NEW GRADE</div>
                  <div style={{ fontSize: 38, fontWeight: 900, color: rescore.overall_grade?.startsWith("A") ? "#00e5a0" : "#f5c542" }}>{rescore.overall_grade}</div>
                </div>
              </div>
              {rescore.improvements?.length > 0 && <div style={{ marginBottom: 10 }}><div style={{ fontSize: 11, color: "#00e5a0", letterSpacing: 2, marginBottom: 8, fontFamily: "'DM Mono', monospace" }}>IMPROVEMENTS</div>{rescore.improvements.map((imp,i) => <div key={i} style={{ display: "flex", gap: 8, fontSize: 13, marginBottom: 6 }}><span style={{ color: "#00e5a0" }}>✓</span><span style={{ color: "#8892a4" }}>{imp}</span></div>)}</div>}
              {rescore.remaining_gaps?.length > 0 && <div><div style={{ fontSize: 11, color: "#ff5a5a", letterSpacing: 2, marginBottom: 8, fontFamily: "'DM Mono', monospace" }}>REMAINING GAPS</div>{rescore.remaining_gaps.map((gap,i) => <div key={i} style={{ display: "flex", gap: 8, fontSize: 13, marginBottom: 6 }}><span style={{ color: "#ff5a5a" }}>✗</span><span style={{ color: "#8892a4" }}>{gap}</span></div>)}</div>}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
