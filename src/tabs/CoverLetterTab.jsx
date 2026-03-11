import { useState } from "react";
import Btn from "../components/Btn";
import SectionLabel from "../components/SectionLabel";
import { callClaude } from "../utils/claude";

export default function CoverLetterTab({ enhanced, jobDesc }) {
  const [letter, setLetter] = useState("");
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true); setLetter("");
    try {
      const result = await callClaude([{ role: "user", content: `Write a professional, compelling cover letter. Specific, not generic.\n\nRESUME: ${enhanced}\nJOB DESCRIPTION: ${jobDesc}\n\nOutput only the cover letter text.` }], "You are an expert cover letter writer.", 4000);
      setLetter(result);
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  if (!letter && !loading) return (
    <div style={{ textAlign: "center", padding: "48px 0" }}>
      <SectionLabel color="#f5c542">📝 COVER LETTER</SectionLabel>
      <p style={{ color: "#5e6a80", marginBottom: 20, fontSize: 13 }}>Generate a tailored cover letter using your enhanced resume.</p>
      <Btn onClick={generate} variant="green">Generate Cover Letter</Btn>
    </div>
  );

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <div><SectionLabel color="#f5c542">📝 COVER LETTER</SectionLabel><div style={{ fontSize: 13, color: "#5e6a80" }}>Tailored to the job using your enhanced resume.</div></div>
        <div style={{ display: "flex", gap: 8 }}>
          <Btn onClick={generate} variant="ghost">↺ Regenerate</Btn>
          <Btn onClick={() => navigator.clipboard.writeText(letter)} variant="green">Copy</Btn>
        </div>
      </div>
      {loading ? (
        <div style={{ textAlign: "center", padding: 60, color: "#5e6a80" }}>
          <div style={{ width: 40, height: 40, border: "3px solid #1e2433", borderTop: "3px solid #f5c542", borderRadius: "50%", animation: "spin 1s linear infinite", margin: "0 auto 16px" }}/>
          Generating your cover letter...
        </div>
      ) : (
        <pre style={{ background: "#060810", border: "1px solid #1e2433", borderRadius: 10, padding: 24, fontSize: 13, lineHeight: 1.9, color: "#c8d0e0", whiteSpace: "pre-wrap", wordBreak: "break-word", maxHeight: 560, overflowY: "auto", margin: 0, fontFamily: "'DM Sans', sans-serif" }}>{letter}</pre>
      )}
    </div>
  );
}
