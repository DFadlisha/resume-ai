import { useState, useRef, useEffect } from "react";
import Btn from "../components/Btn";
import SectionLabel from "../components/SectionLabel";
import ScoreRing from "../components/ScoreRing";
import { callClaude, parseJSON } from "../utils/claude";
import html2pdf from "html2pdf.js";
import ResumeTemplate from "../components/ResumeTemplate";
import ResumeTemplate2 from "../components/ResumeTemplate2";
import ResumeTemplate3 from "../components/ResumeTemplate3";

export default function EnhancedResumeTab({ enhanced, original, jobDesc }) {
  const [view, setView] = useState("template");
  const [edited, setEdited] = useState(enhanced);
  const [rescoring, setRescoring] = useState(false);
  const [rescore, setRescore] = useState(null);
  const [templateData, setTemplateData] = useState(null);
  const [isParsingTemplate, setIsParsingTemplate] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState("t1");
  const [showExport, setShowExport] = useState(false);
  const printRef = useRef(null);

  const ai = (messages, system, tokens = 4000, expectJson = false) => callClaude(messages, system, tokens, expectJson);

  useEffect(() => {
    if (view === "template" && !templateData && !isParsingTemplate) {
      generateTemplateData();
    }
  }, [view]);

  const rescoreResume = async () => {
    setRescoring(true);
    try {
      const raw = await ai([{ role: "user", content: `Score this edited resume vs job description. Return ONLY valid JSON, no markdown.\n\nEDITED RESUME: ${edited}\nJOB DESCRIPTION: ${jobDesc}\n\nJSON: {"ats_score":<0-100>,"keyword_match_pct":<0-100>,"format_score":<0-100>,"overall_grade":"<A+|A|B+|B|C|D>","improvements":["...","..."],"remaining_gaps":["...","..."]}` }], "You are an ATS expert. Return only JSON.");
      setRescore(parseJSON(raw));
    } catch (e) { console.error(e); }
    setRescoring(false);
  };

  const generateTemplateData = async () => {
    if (templateData) return; // already parsed
    setIsParsingTemplate(true);
    try {
      const raw = await ai([{ role: "user", content: `You are a precise data extractor. Extract the structured data from the following Resume Text and populate the exact JSON schema below. 
CRITICAL RULE: You MUST copy the text VERBATIM. Do NOT rewrite, summarize, or omit ANY bullet points, skills, or objectives. The content in the JSON must exactly match the text provided.

JSON SCHEMA:
{
  "name": "", "email": "", "phone": "", "linkedin": "", "objective": "Exact paragraph from text",
  "experience": [{ "title": "", "company": "", "date": "", "bullets": ["Exact bullet 1", "Exact bullet 2"] }],
  "education": [{ "institution": "", "degree": "", "date": "", "cgpa": "", "coursework": "" }],
  "skills": ["<category: exact list of skills>"], "certifications": ["<exact certification>"], "workshops": ["<exact workshop>"]
}

RESUME TEXT TO PARSE:
${edited}` }], "You are a strict JSON data extractor. Output ONLY valid JSON, no markdown.", 16000, true);
      setTemplateData(parseJSON(raw));
    } catch (e) {
      console.error("Failed to parse template data", e);
      alert("Failed to populate template data. Please try again.");
    }
    setIsParsingTemplate(false);
  };

  const handleSetView = (newView) => {
    setView(newView);
    if (newView === "template") {
      generateTemplateData();
    } else {
      // If user goes back to editing, clear template data so it forces a re-parse next time
      setTemplateData(null);
    }
  };

  const exportToPDF = () => {
    if (!printRef.current) {
      alert("Please click '📄 View Template' first to generate your formatted resume before exporting.");
      return;
    }
    const element = printRef.current;
    const opt = {
      margin: 0,
      filename: "Enhanced_Resume.pdf",
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2 },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      pagebreak: { mode: "avoid-all" }
    };
    html2pdf().set(opt).from(element).save();
    setShowExport(false);
  };

  const exportToDOC = () => {
    if (!printRef.current) {
        alert("Please click '📄 View Template' first to generate your formatted resume before exporting.");
        return;
    }
    
    const preHtml = "<html xmlns:o='urn:schemas-microsoft-com:office:office' xmlns:w='urn:schemas-microsoft-com:office:word' xmlns='http://www.w3.org/TR/REC-html40'><head><meta charset='utf-8'><title>Export HTML To Doc</title></head><body>";
    const postHtml = "</body></html>";
    const html = preHtml + printRef.current.innerHTML + postHtml;

    const blob = new Blob(['\ufeff', html], {
      type: 'application/msword'
    });
    
    const url = 'data:application/vnd.ms-word;charset=utf-8,' + encodeURIComponent(html);
    const filename = "Enhanced_Resume.doc";
    
    const downloadLink = document.createElement("a");
    document.body.appendChild(downloadLink);
    
    if (navigator.msSaveOrOpenBlob) {
      navigator.msSaveOrOpenBlob(blob, filename);
    } else {
      downloadLink.href = url;
      downloadLink.download = filename;
      downloadLink.click();
    }
    
    document.body.removeChild(downloadLink);
    setShowExport(false);
  };

  return (
    <div>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 20, flexWrap: "wrap", gap: 10 }}>
        <div>
          <SectionLabel>RESUME TEMPLATE</SectionLabel>
          <div style={{ fontSize: 13, color: "#5e6a80" }}>Your resume has been automatically enhanced and formatted! Toggle to Editor if you wish to make manual changes.</div>
        </div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          <Btn onClick={() => handleSetView("enhanced")} variant={view === "enhanced" ? "active" : "ghost"}>📝 Editor</Btn>
          <Btn onClick={() => handleSetView("template")} variant={view === "template" ? "active" : "ghost"}>📄 View Template</Btn>
          
          {view === "enhanced" && (
            <>
              <Btn onClick={() => setEdited(original)} variant={edited === original ? "active" : "ghost"} style={{ border: "1px solid #2e364f" }}>Revert to Original</Btn>
              <Btn onClick={() => setEdited(enhanced)} variant={edited === enhanced ? "active" : "ghost"} style={{ border: "1px solid #2e364f" }}>Use AI Version</Btn>
              <Btn onClick={() => navigator.clipboard.writeText(edited)} variant="green">Copy</Btn>
            </>
          )}

          <div style={{ position: "relative" }}>
            <Btn onClick={() => setShowExport(!showExport)} variant="blue">📄 Export ▾</Btn>
            {showExport && (
              <div style={{ position: "absolute", top: "100%", right: 0, marginTop: 4, background: "#1e2433", border: "1px solid #2e364f", borderRadius: 8, padding: 8, display: "flex", flexDirection: "column", gap: 4, zIndex: 100, minWidth: 140, boxShadow: "0 10px 25px rgba(0,0,0,0.5)" }}>
                <Btn onClick={exportToPDF} variant="ghost" style={{ justifyContent: "flex-start", width: "100%", textAlign: "left", color: "#e8eaf0", border: "none" }}>📄 As PDF</Btn>
                <Btn onClick={exportToDOC} variant="ghost" style={{ justifyContent: "flex-start", width: "100%", textAlign: "left", color: "#e8eaf0", border: "none" }}>📝 As Word (.doc)</Btn>
              </div>
            )}
          </div>
        </div>
      </div>

      {view === "template" ? (
        <div style={{ background: "#f0f2f5", padding: "20px", borderRadius: 10, overflowX: "auto", border: "1px solid #1e2433", position: "relative" }}>
          {isParsingTemplate && (
            <div style={{ position: "absolute", inset: 0, background: "rgba(255,255,255,0.8)", zIndex: 10, display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
              <div style={{ fontSize: 24, marginBottom: 10 }}>✨</div>
              <div style={{ color: "#000", fontWeight: "bold" }}>Generating Template Data...</div>
            </div>
          )}
          <div style={{ display: "flex", justifyContent: "center", gap: 10, marginBottom: 16 }}>
            <Btn onClick={() => setSelectedTemplate("t1")} variant={selectedTemplate === "t1" ? "blue" : "ghost"}>Template 1 (Classic)</Btn>
            <Btn onClick={() => setSelectedTemplate("t2")} variant={selectedTemplate === "t2" ? "blue" : "ghost"}>Template 2 (Minimal)</Btn>
            <Btn onClick={() => setSelectedTemplate("t3")} variant={selectedTemplate === "t3" ? "blue" : "ghost"}>Template 3 (Split)</Btn>
          </div>
          <div style={{ minWidth: "210mm" }}>
            {selectedTemplate === "t1" && <ResumeTemplate ref={printRef} data={templateData} />}
            {selectedTemplate === "t2" && <ResumeTemplate2 ref={printRef} data={templateData} />}
            {selectedTemplate === "t3" && <ResumeTemplate3 ref={printRef} data={templateData} />}
          </div>
        </div>
      ) : (
        <textarea value={edited} onChange={e => setEdited(e.target.value)} style={{ width: "100%", minHeight: 420, background: "#060810", border: "1px solid #1e2433", borderRadius: 10, padding: 20, color: "#c8d0e0", fontSize: 13, lineHeight: 1.8, resize: "vertical", boxSizing: "border-box", fontFamily: "'DM Sans', sans-serif" }}/>
      )}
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
