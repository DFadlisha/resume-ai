import { useState } from "react";
import Header from "./components/Header";
import InputPage from "./pages/InputPage";
import AnalyzingPage from "./pages/AnalyzingPage";
import ResultsPage from "./pages/ResultsPage";
import { callClaude, parseJSON } from "./utils/claude";

export default function App() {
  const [step, setStep] = useState("input");
  const [resumeText, setResumeText] = useState("");
  const [jobDesc, setJobDesc] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [enhanced, setEnhanced] = useState("");
  const [error, setError] = useState("");
  const [analyzeStage, setAnalyzeStage] = useState(0);

  const ai = (messages, system, maxTokens = 16000, expectJson = false) =>
    callClaude(messages, system, maxTokens, expectJson);

  const analyzeResume = async () => {
    if (!resumeText.trim() || !jobDesc.trim()) {
      setError("Please provide both your resume and the job description.");
      return;
    }
    setError("");
    setStep("analyzing");
    setAnalyzeStage(0);

    const system = `You are an elite ATS expert and professional resume writer. Return only valid JSON when asked.`;

    try {
      setAnalyzeStage(1);
      const analysisRaw = await ai([{
        role: "user",
        content: `Analyze this resume vs job description. Return ONLY valid JSON, no markdown.

RESUME: ${resumeText}
JOB DESCRIPTION: ${jobDesc}

JSON: {"ats_score":<0-100>,"keyword_match_pct":<0-100>,"format_score":<0-100>,"overall_grade":"<A+|A|B+|B|C|D>","found_keywords":["..."],"missing_keywords":["..."],"strengths":["...","...","..."],"weaknesses":["...","...","..."],"quick_tips":["...","...","...","..."]}`
      }], system, 16000, true);

      const parsed = parseJSON(analysisRaw);
      setAnalyzeStage(2);

      const enhancedResume = await ai([{
        role: "user",
        content: `Rewrite this resume optimized for the job. Output plain text only, no commentary.

RESUME: ${resumeText}
JOB DESCRIPTION: ${jobDesc}
MUST ADD KEYWORDS: ${parsed.missing_keywords?.join(", ")}

Rules: weave in keywords naturally, quantify achievements, strong action verbs, ATS-friendly headers, no fake experience.`
      }], system);

      setAnalysis(parsed);
      setEnhanced(enhancedResume);
      setStep("results");
    } catch (err) {
      setError(err.message || "Something went wrong. Please try again.");
      setStep("input");
    }
  };

  const reset = () => {
    setStep("input"); setAnalysis(null); setEnhanced("");
    setResumeText(""); setJobDesc(""); setError("");
  };

  return (
    <div style={{ minHeight: "100vh", background: "#0a0d14" }}>
      <Header
        onReset={reset}
        showReset={step === "results"}
      />

      {step === "input" && (
        <InputPage
          resumeText={resumeText} setResumeText={setResumeText}
          jobDesc={jobDesc} setJobDesc={setJobDesc}
          onAnalyze={analyzeResume} error={error}
        />
      )}

      {step === "analyzing" && <AnalyzingPage stage={analyzeStage}/>}

      {step === "results" && analysis && (
        <ResultsPage
          analysis={analysis} enhanced={enhanced}
          resumeText={resumeText} jobDesc={jobDesc}
        />
      )}
    </div>
  );
}
