import { useState } from "react";
import Btn from "../components/Btn";
import SectionLabel from "../components/SectionLabel";
import Tag from "../components/Tag";
import { callClaude, parseJSON } from "../utils/claude";

export default function JobTitlesTab({ resumeText }) {
  const [titles, setTitles] = useState([]);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true); setTitles([]);
    try {
      const raw = await callClaude([{ role: "user", content: `Suggest 6 best-fit job titles for this resume. Return ONLY valid JSON array, no markdown.\n\nRESUME: ${resumeText}\n\nJSON: [{"title":"...","match_score":<0-100>,"reason":"...","search_keywords":["...","...","..."]}]` }], "You are a career advisor. Return only JSON.", 4000);
      setTitles(parseJSON(raw));
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  if (!titles.length && !loading) return (
    <div style={{ textAlign: "center", padding: "48px 0" }}>
      <SectionLabel color="#fb923c">🎯 JOB TITLE MATCHER</SectionLabel>
      <p style={{ color: "#5e6a80", marginBottom: 20, fontSize: 13 }}>Find best-fit job titles based on your skills and experience.</p>
      <Btn onClick={generate} variant="green">Match Job Titles</Btn>
    </div>
  );

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <div><SectionLabel color="#fb923c">🎯 JOB TITLE MATCHER</SectionLabel><div style={{ fontSize: 13, color: "#5e6a80" }}>Best-fit roles based on your skills.</div></div>
        <Btn onClick={generate} variant="ghost">↺ Regenerate</Btn>
      </div>
      {loading ? (
        <div style={{ textAlign: "center", padding: 60, color: "#5e6a80" }}>
          <div style={{ width: 40, height: 40, border: "3px solid #1e2433", borderTop: "3px solid #fb923c", borderRadius: "50%", animation: "spin 1s linear infinite", margin: "0 auto 16px" }}/>
          Matching job titles...
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "repeat(3,1fr)", gap: 14 }}>
          {titles.map((t,i) => (
            <div key={i} style={{ background: "#0a0d14", border: "1px solid #1e2433", borderRadius: 12, padding: 20 }}>
              <div style={{ display: "flex", justifyContent: "space-between", marginBottom: 10, gap: 8 }}>
                <div style={{ fontSize: 14, fontWeight: 700, color: "#e8eaf0", lineHeight: 1.3 }}>{t.title}</div>
                <div style={{ fontSize: 18, fontWeight: 900, flexShrink: 0, color: t.match_score >= 80 ? "#00e5a0" : t.match_score >= 60 ? "#f5c542" : "#fb923c" }}>{t.match_score}%</div>
              </div>
              <div style={{ fontSize: 12, color: "#5e6a80", marginBottom: 12, lineHeight: 1.5 }}>{t.reason}</div>
              <div>{t.search_keywords?.map((kw,j) => <Tag key={j} text={kw} type="neutral"/>)}</div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
