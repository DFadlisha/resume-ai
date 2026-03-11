import { useState } from "react";
import Btn from "../components/Btn";
import SectionLabel from "../components/SectionLabel";
import InterviewCard from "../components/InterviewCard";
import { callClaude, parseJSON } from "../utils/claude";

export default function InterviewPrepTab({ enhanced, jobDesc }) {
  const [questions, setQuestions] = useState([]);
  const [loading, setLoading] = useState(false);

  const generate = async () => {
    setLoading(true); setQuestions([]);
    try {
      const raw = await callClaude([{ role: "user", content: `Generate 8 likely interview questions with strategies. Return ONLY valid JSON array, no markdown.\n\nRESUME: ${enhanced}\nJOB DESCRIPTION: ${jobDesc}\n\nJSON: [{"question":"...","category":"<Behavioral|Technical|Situational|Role-Specific>","tip":"...","key_points":["...","...","..."]}]` }], "You are an expert interview coach. Return only JSON.", 4000);
      setQuestions(parseJSON(raw));
    } catch (e) { console.error(e); }
    setLoading(false);
  };

  if (!questions.length && !loading) return (
    <div style={{ textAlign: "center", padding: "48px 0" }}>
      <SectionLabel color="#c084fc">🎤 INTERVIEW PREP</SectionLabel>
      <p style={{ color: "#5e6a80", marginBottom: 20, fontSize: 13 }}>Get predicted interview questions with answer strategies.</p>
      <Btn onClick={generate} variant="green">Generate Interview Questions</Btn>
    </div>
  );

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <div><SectionLabel color="#c084fc">🎤 INTERVIEW PREP</SectionLabel><div style={{ fontSize: 13, color: "#5e6a80" }}>Click each question to see strategy & key points.</div></div>
        <Btn onClick={generate} variant="ghost">↺ Regenerate</Btn>
      </div>
      {loading ? (
        <div style={{ textAlign: "center", padding: 60, color: "#5e6a80" }}>
          <div style={{ width: 40, height: 40, border: "3px solid #1e2433", borderTop: "3px solid #c084fc", borderRadius: "50%", animation: "spin 1s linear infinite", margin: "0 auto 16px" }}/>
          Predicting interview questions...
        </div>
      ) : (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          {questions.map((q, i) => <InterviewCard key={i} q={q} index={i}/>)}
        </div>
      )}
    </div>
  );
}
