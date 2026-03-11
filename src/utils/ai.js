/**
 * Unified AI client — Gemini 2.5 Flash.
 * Config: { apiKey, model }
 */

// ── Helpers ──────────────────────────────────────────────────────────────────
const sleep = (ms) => new Promise(resolve => setTimeout(resolve, ms));

// ── Gemini ───────────────────────────────────────────────────────────────────
const MAX_RETRIES = 3;
const BASE_DELAY_MS = 2000; // 2 seconds

const callGemini = async (messages, system, maxTokens, { apiKey, model }) => {
  if (!apiKey) throw new Error("Gemini API key is missing. Add it in Settings.");

  // Convert messages to Gemini format
  const contents = messages.map(m => ({
    role: m.role === "assistant" ? "model" : "user",
    parts: [{ text: m.content }],
  }));

  const body = JSON.stringify({
    system_instruction: { parts: [{ text: system }] },
    contents,
    generationConfig: { maxOutputTokens: maxTokens },
  });

  const url = `https://generativelanguage.googleapis.com/v1beta/models/${model}:generateContent?key=${apiKey}`;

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
        lastError.message = "Rate limit exceeded. Please wait a minute and try again. The free tier allows ~15 requests per minute.";
      }
      throw lastError;
    }

    const data = await response.json();
    return data.candidates?.[0]?.content?.parts?.map(p => p.text || "").join("") || "";
  }

  throw lastError || new Error("Max retries exceeded.");
};

// ── Unified entry point ──────────────────────────────────────────────────────
export const callAI = async (messages, system, maxTokens = 16000, aiConfig) => {
  if (!aiConfig) throw new Error("No AI config provided.");
  return callGemini(messages, system, maxTokens, aiConfig);
};

/** Parse JSON from AI response safely — strips markdown fences */
export const parseJSON = (raw) => {
  const clean = raw.replace(/```json|```/g, "").trim();
  return JSON.parse(clean);
};

// Default Gemini config (reads from Vite env)
export const defaultGeminiConfig = () => ({
  provider: "gemini",
  apiKey: typeof import.meta !== "undefined" ? import.meta.env?.VITE_GEMINI_API_KEY : "",
  model: "gemini-2.5-flash",
});
