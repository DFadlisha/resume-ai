import { useRef, useState } from "react";
import Card from "../components/Card";
import SectionLabel from "../components/SectionLabel";
import { extractPdfText } from "../utils/extractPdf";
import { extractDocxText } from "../utils/extractDocx";

export default function InputPage({ resumeText, setResumeText, jobDesc, setJobDesc, onAnalyze, error }) {
  const [fileName, setFileName] = useState("");
  const [fileLoading, setFileLoading] = useState(false);
  const [fileError, setFileError] = useState("");
  const fileRef = useRef();

  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setFileName(file.name);
    setFileLoading(true);
    setFileError("");
    try {
      const ext = file.name.split(".").pop().toLowerCase();
      const arrayBuffer = await file.arrayBuffer();
      let text = "";
      if (ext === "pdf") text = await extractPdfText(arrayBuffer);
      else if (ext === "docx" || ext === "doc") text = await extractDocxText(arrayBuffer);
      else text = await file.text();
      if (!text.trim()) throw new Error("Could not extract text. Try pasting manually.");
      setResumeText(text);
    } catch (err) {
      setFileError(err.message);
      setFileName("");
    }
    setFileLoading(false);
  };

  return (
    <div style={{ maxWidth: 880, margin: "0 auto", padding: "48px 24px" }}>
      {/* Hero */}
      <div style={{ textAlign: "center", marginBottom: 52 }}>
        <div style={{
          display: "inline-block", padding: "4px 14px", borderRadius: 20,
          background: "#00e5a011", border: "1px solid #00e5a033", color: "#00e5a0",
          fontSize: 11, letterSpacing: 3, marginBottom: 20, fontFamily: "'DM Mono', monospace"
        }}>AI-POWERED · ATS OPTIMIZER</div>
        <h1 style={{ fontSize: 42, fontWeight: 900, color: "#e8eaf0", margin: "0 0 14px", lineHeight: 1.1 }}>
          Beat the ATS.<br />Land the Interview.
        </h1>
        <p style={{ color: "#5e6a80", fontSize: 15, maxWidth: 520, margin: "0 auto", lineHeight: 1.7 }}>
          Paste your resume & job description. Get an ATS score, enhanced resume, cover letter, interview prep, and job title matches — all powered by AI.
        </p>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, marginBottom: 20 }}>
        {/* Resume Upload */}
        <Card>
          <SectionLabel>YOUR RESUME</SectionLabel>
          <div
            onClick={() => !fileLoading && fileRef.current.click()}
            style={{
              border: "2px dashed #1e2433", borderRadius: 8, padding: "18px 16px",
              textAlign: "center", cursor: fileLoading ? "wait" : "pointer",
              marginBottom: 16, background: fileName ? "#00e5a008" : "transparent"
            }}
          >
            <div style={{ fontSize: 22, marginBottom: 6 }}>{fileLoading ? "⏳" : "📄"}</div>
            <div style={{ fontSize: 12, color: fileName ? "#00e5a0" : "#5e6a80" }}>
              {fileLoading ? "Extracting text..." : fileName || "Upload PDF, DOCX, or TXT"}
            </div>
            <div style={{ fontSize: 10, color: "#3a4255", marginTop: 3 }}>
              {fileLoading ? "please wait" : "click to browse"}
            </div>
            <input ref={fileRef} type="file" accept=".pdf,.doc,.docx,.txt,.md" onChange={handleFile} style={{ display: "none" }} />
          </div>
          {fileError && <div style={{ color: "#ff5a5a", fontSize: 12, marginBottom: 10 }}>⚠️ {fileError}</div>}
          <div style={{ fontSize: 10, color: "#3a4255", marginBottom: 8, letterSpacing: 1, fontFamily: "'DM Mono', monospace" }}>OR PASTE DIRECTLY</div>
          <textarea
            value={resumeText}
            onChange={e => setResumeText(e.target.value)}
            placeholder="Paste your resume text here..."
            style={{
              width: "100%", minHeight: 220, background: "#060810", border: "1px solid #1e2433",
              borderRadius: 8, padding: 14, color: "#c8d0e0", fontSize: 13, lineHeight: 1.7,
              resize: "vertical", boxSizing: "border-box", fontFamily: "'DM Sans', sans-serif"
            }}
          />
        </Card>

        {/* Job Description */}
        <Card>
          <SectionLabel color="#5e9eff">JOB DESCRIPTION</SectionLabel>
          <textarea
            value={jobDesc}
            onChange={e => setJobDesc(e.target.value)}
            placeholder="Paste the full job description here — requirements, responsibilities, qualifications..."
            style={{
              width: "100%", minHeight: 340, background: "#060810", border: "1px solid #1e2433",
              borderRadius: 8, padding: 14, color: "#c8d0e0", fontSize: 13, lineHeight: 1.7,
              resize: "vertical", boxSizing: "border-box", fontFamily: "'DM Sans', sans-serif"
            }}
          />
          <div style={{ marginTop: 10, fontSize: 12, color: "#3a4255" }}>💡 More detail = better optimization</div>
        </Card>
      </div>

      {error && (
        <div style={{ background: "#ff5a5a11", border: "1px solid #ff5a5a33", borderRadius: 8, padding: "12px 16px", marginBottom: 20, color: "#ff5a5a", fontSize: 13 }}>
          ⚠️ {error}
        </div>
      )}

      <div style={{ textAlign: "center" }}>
        <button
          onClick={onAnalyze}
          style={{
            background: "linear-gradient(135deg,#00e5a0,#00c47a)", color: "#0a0d14",
            padding: "16px 52px", borderRadius: 10, border: "none", fontSize: 15,
            fontWeight: 800, cursor: "pointer", letterSpacing: 1,
            boxShadow: "0 0 40px #00e5a033", fontFamily: "'DM Sans', sans-serif"
          }}
        >
          ⚡ Analyze & Optimize Resume
        </button>
      </div>
    </div>
  );
}
