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

JSON: {"ats_score":<0-100>,"keyword_match_pct":<0-100>,"format_score":<0-100>,"overall_grade":"<A+|A|B+|B|C|D>","found_keywords":["..."],"missing_keywords":["..."],"strengths":["...","...","..."],"weaknesses":["...","...","..."],"quick_tips":["...","...","...","..."]}

Evaluate based on STRICT ATS rules: 
- Dates must be readable Month Year formats
- Keywords must be perfectly contextualized
- Experience must feature quantifiable metrics and strong action verbs
- Experience must be in reverse chronological order`
      }], system, 16000, true);

      const parsed = parseJSON(analysisRaw);
      setAnalyzeStage(2);

      const enhancedResume = await ai([{
        role: "user",
        content: `Rewrite this resume optimized for the job. Output plain text only, no commentary.

RESUME: ${resumeText}
JOB DESCRIPTION: ${jobDesc}
MUST ADD KEYWORDS: ${parsed.missing_keywords?.join(", ")}

Rules for exactly how to write the ATS optimized text:
1. Contact info AT THE TOP: Name, Email, Phone, Location (City, Country), LinkedIn URL. (MAKE UP MISSING, LOGICAL DATA SO THE TEMPLATE IS FULL. E.g., add a logical generic phone number or city if missing so the template isn't empty).
2. Write a single "Professional Summary" integrating keywords.
3. Use exact section headers ONLY: "Work Experience", "Education", "Skills", "Professional Summary", "Certifications".
4. Experience must be exactly: "Job Title — Company Name\\nMonth Year - Month Year". Followed by 4-6 bullet points. 
5. EVERY experience bullet must start with a strong action verb (Led, Built, Increased, etc) and quantify everything with numbers/percentages!
6. Weave in the exact MISSING KEYWORDS matching the exact spelling from the job post.
7. List skills as comma-separated plain text.
8. NEVER fabricate completely fake new jobs, but dramatically upgrade the phrasing of existing ones to prove impact with numbers.
9. Format all dates as exactly Month Year (e.g., "January 2022") and order newest first.`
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
