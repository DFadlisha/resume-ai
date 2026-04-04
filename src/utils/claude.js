// ─── Helpers ─────────────────────────────────────────────────────────────────
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

const hashStr = (str) => {
  let hash = 0;
  for (let i = 0; i < str.length; i++) hash = (hash << 5) - hash + str.charCodeAt(i) | 0;
  return "ai_cache_" + Math.abs(hash);
};

const MAX_RETRIES = 3;
const BASE_DELAY_MS = 2000;

// ─── Gemini 2.5 Flash ───────────────────────────────────────────────────────────
const callGemini = async (messages, system, maxTokens, expectJson = false) => {
  const apiKey = import.meta.env.VITE_GEMINI_API_KEY;
  if (!apiKey) throw new Error("Missing VITE_GEMINI_API_KEY in .env");

  // Convert messages to Gemini format
  const contents = messages.map(m => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const url = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${apiKey}`;
  
  const generationConfig = { maxOutputTokens: maxTokens };
  if (expectJson) {
    generationConfig.responseMimeType = "application/json";
  }

  const body = JSON.stringify({
    system_instruction: { parts: [{ text: system }] },
    contents,
    generationConfig,
  });

  const cacheKey = hashStr(body);
  const cached = localStorage.getItem(cacheKey);
  if (cached) {
    console.log("Using cached AI response to save API limits.");
    return cached;
  }

  let lastError;

  for (let attempt = 0; attempt <= MAX_RETRIES; attempt++) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body,
    });

    // If rate-limited (429), wait and retry
    if (response.status === 429 && attempt < MAX_RETRIES) {
      const delay = BASE_DELAY_MS * Math.pow(2, attempt); // 2s, 4s, 8s
      console.warn(`Rate limited (429). Retrying in ${delay / 1000}s... (attempt ${attempt + 1}/${MAX_RETRIES})`);
      await sleep(delay);
      continue;
    }

    if (!response.ok) {
      const err = await response.json().catch(() => ({}));
      lastError = new Error(err?.error?.message || `Gemini API error: ${response.status}`);
      if (response.status === 429) {
        lastError.message = "Rate limit exceeded (429). You may have hit the 15 requests/minute limit or the daily limit for the free tier. Try again in a minute, or use a new Google API key.";
      }
      throw lastError;
    }

    const data = await response.json();
    const result = data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
    
    if (result) {
      try { localStorage.setItem(cacheKey, result); } catch (e) { /* ignore storage full */ }
    }
    
    return result;
  }

  throw lastError || new Error("Max retries exceeded.");
};

// ─── Unified callClaude (now uses Gemini) ─────────────────────────────────────
export const callClaude = async (messages, system, maxTokens = 16000, expectJson = false) => {
  return callGemini(messages, system, maxTokens, expectJson);
};

export const parseJSON = (raw) => {
  let clean = raw.replace(/```json/gi, "").replace(/```/g, "").trim();
  
  // Try to extract just the JSON object if there's surrounding text
  const startIndex = clean.indexOf("{");
  const endIndex = clean.lastIndexOf("}");
  
  if (startIndex !== -1 && endIndex !== -1) {
    clean = clean.substring(startIndex, endIndex + 1);
  }

  // Attempt to fix unescaped newlines inside strings (which cause "Unterminated string" in JSON.parse)
  // This safely replaces literal newlines with space, but only inside quote blocks (heuristic)
  clean = clean.replace(/(?<=:\s*"(?:[^"\\]|\\.)*)\n(?=(?:[^"\\]|\\.)*")/g, " ");

  try {
    return JSON.parse(clean);
  } catch (err) {
    console.error("JSON Parsing Error! Raw output from AI was:\n", raw);
    console.error("Cleaned string we tried to parse:\n", clean);
    throw new Error("The AI returned improperly formatted data (" + err.message + "). Please click Analyze again.");
  }
};
