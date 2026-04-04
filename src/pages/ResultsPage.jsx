import { useState } from "react";
import Card from "../components/Card";
import ScoreRing from "../components/ScoreRing";
import Tag from "../components/Tag";
import SectionLabel from "../components/SectionLabel";
import EnhancedResumeTab from "../tabs/EnhancedResumeTab";
import CoverLetterTab from "../tabs/CoverLetterTab";
import InterviewPrepTab from "../tabs/InterviewPrepTab";
import JobTitlesTab from "../tabs/JobTitlesTab";

const TABS = [
  { id: "enhanced",  label: "✨ Enhanced Template" },
  { id: "cover",     label: "✉️ Cover Letter" },
  { id: "interview", label: "🎤 Interview Prep" },
  { id: "titles",    label: "🎯 Job Titles" },
];

export default function ResultsPage({ analysis, enhanced, resumeText, jobDesc }) {
  const [activeTab, setActiveTab] = useState("enhanced");
  const gradeColor = analysis.overall_grade?.startsWith("A") ? "#00e5a0"
    : analysis.overall_grade?.startsWith("B") ? "#f5c542" : "#ff5a5a";

  return (
    <div style={{ maxWidth: 1020, margin: "0 auto", padding: "40px 24px" }}>
      <Card style={{ marginBottom: 20, display: "flex", alignItems: "center", justifyContent: "space-between", flexWrap: "wrap", gap: 24, padding: "28px 36px" }}>
        <div>
          <SectionLabel>ANALYSIS COMPLETE</SectionLabel>
          <div style={{ fontSize: 30, fontWeight: 900, color: "#e8eaf0", marginBottom: 6 }}>
            Grade: <span style={{ color: gradeColor }}>{analysis.overall_grade}</span>
          </div>
          <div style={{ fontSize: 13, color: "#5e6a80", maxWidth: 340, lineHeight: 1.6 }}>
            {analysis.ats_score >= 80 ? "Excellent match! Review the enhanced version for final polish."
              : analysis.ats_score >= 60 ? "Decent match. The enhanced version significantly boosts your chances."
              : "Low match. Use the AI-enhanced version to dramatically improve your score."}
          </div>
        </div>
        <div style={{ display: "flex", gap: 36, flexWrap: "wrap" }}>
          <ScoreRing score={analysis.ats_score} label="ATS Score"/>
          <ScoreRing score={analysis.keyword_match_pct} label="Keywords"/>
          <ScoreRing score={analysis.format_score} label="Format"/>
        </div>
      </Card>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <Card><SectionLabel>✓ KEYWORDS FOUND</SectionLabel><div>{analysis.found_keywords?.map((k,i) => <Tag key={i} text={k} type="found"/>)}</div></Card>
        <Card><SectionLabel color="#ff5a5a">✗ MISSING KEYWORDS</SectionLabel><div>{analysis.missing_keywords?.map((k,i) => <Tag key={i} text={k} type="missing"/>)}</div></Card>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16, marginBottom: 16 }}>
        <Card>
          <SectionLabel>STRENGTHS</SectionLabel>
          {analysis.strengths?.map((s,i) => <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, fontSize: 13 }}><span style={{ color: "#00e5a0" }}>▸</span><span style={{ color: "#8892a4" }}>{s}</span></div>)}
        </Card>
        <Card>
          <SectionLabel color="#ff5a5a">AREAS TO IMPROVE</SectionLabel>
          {analysis.weaknesses?.map((s,i) => <div key={i} style={{ display: "flex", gap: 10, marginBottom: 10, fontSize: 13 }}><span style={{ color: "#ff5a5a" }}>▸</span><span style={{ color: "#8892a4" }}>{s}</span></div>)}
        </Card>
      </div>

      <Card style={{ marginBottom: 16, background: "#0a0f1a", border: "1px solid #5e9eff22" }}>
        <SectionLabel color="#5e9eff">💡 QUICK TIPS</SectionLabel>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10 }}>
          {analysis.quick_tips?.map((t,i) => (
            <div key={i} style={{ display: "flex", gap: 10, fontSize: 13 }}>
              <span style={{ color: "#5e9eff", fontFamily: "'DM Mono', monospace", flexShrink: 0 }}>0{i+1}</span>
              <span style={{ color: "#8892a4" }}>{t}</span>
            </div>
          ))}
        </div>
      </Card>

      <div style={{ background: "#0d1018", border: "1px solid #1e2433", borderRadius: 14, overflow: "hidden" }}>
        <div style={{ display: "flex", borderBottom: "1px solid #1e2433", background: "#0a0d14" }}>
          {TABS.map(tab => (
            <button key={tab.id} onClick={() => setActiveTab(tab.id)} style={{
              padding: "14px 18px", border: "none", cursor: "pointer", fontSize: 13, fontWeight: 600,
              background: activeTab === tab.id ? "#0d1018" : "transparent",
              color: activeTab === tab.id ? "#e8eaf0" : "#5e6a80",
              borderBottom: activeTab === tab.id ? "2px solid #00e5a0" : "2px solid transparent",
              fontFamily: "'DM Sans', sans-serif", transition: "all 0.2s", flex: 1
            }}>{tab.label}</button>
          ))}
        </div>
        <div style={{ padding: 28 }}>
          {activeTab === "enhanced"  && <EnhancedResumeTab enhanced={enhanced} original={resumeText} jobDesc={jobDesc}/>}
          {activeTab === "cover"     && <CoverLetterTab enhanced={enhanced} jobDesc={jobDesc}/>}
          {activeTab === "interview" && <InterviewPrepTab enhanced={enhanced} jobDesc={jobDesc}/>}
          {activeTab === "titles"    && <JobTitlesTab resumeText={resumeText}/>}
        </div>
      </div>
    </div>
  );
}
