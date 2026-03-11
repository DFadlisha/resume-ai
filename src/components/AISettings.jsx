import { useState } from "react";

export default function AISettings({ config, onChange, onClose }) {
  const [local, setLocal] = useState(config);
  const [testing, setTesting] = useState(false);
  const [testResult, setTestResult] = useState(null);

  const update = (key, value) => setLocal(prev => ({ ...prev, [key]: value }));

  const testConnection = async () => {
    setTesting(true);
    setTestResult(null);
    try {
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=${local.apiKey}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            contents: [{ role: "user", parts: [{ text: "Hi" }] }],
            generationConfig: { maxOutputTokens: 10 },
          }),
        }
      );
      if (!res.ok) {
        const e = await res.json().catch(() => ({}));
        throw new Error(e?.error?.message || `Status ${res.status}`);
      }
      setTestResult({ ok: true, msg: "Connected to Gemini 2.5 Flash ✓" });
    } catch (err) {
      setTestResult({ ok: false, msg: err.message });
    }
    setTesting(false);
  };

  const save = () => { onChange(local); onClose(); };

  const inputStyle = {
    width: "100%", background: "#060810", border: "1px solid #1e2433",
    borderRadius: 8, padding: "10px 14px", color: "#c8d0e0", fontSize: 13,
    fontFamily: "'DM Mono', monospace", boxSizing: "border-box", outline: "none",
  };

  return (
    <div style={{
      position: "fixed", inset: 0, background: "#000000aa", zIndex: 200,
      display: "flex", alignItems: "center", justifyContent: "center", padding: 24,
    }}>
      <div style={{
        background: "#0d1018", border: "1px solid #1e2433", borderRadius: 16,
        padding: 32, width: "100%", maxWidth: 480, boxShadow: "0 24px 80px #000a",
      }}>
        {/* Header */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 28 }}>
          <div>
            <div style={{ fontSize: 16, fontWeight: 800, color: "#e8eaf0" }}>AI Settings</div>
            <div style={{ fontSize: 12, color: "#5e6a80", marginTop: 2 }}>Powered by Gemini 2.5 Flash</div>
          </div>
          <button onClick={onClose} style={{ background: "none", border: "none", color: "#5e6a80", fontSize: 20, cursor: "pointer" }}>✕</button>
        </div>

        {/* Provider Display */}
        <div style={{ marginBottom: 24 }}>
          <div style={{ fontSize: 11, color: "#8892a4", letterSpacing: 2, marginBottom: 10, fontFamily: "'DM Mono', monospace" }}>MODEL</div>
          <div style={{
            padding: "14px 16px", borderRadius: 10,
            border: "1px solid #4285f466",
            background: "#4285f411",
          }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: "#e8eaf0", marginBottom: 4 }}>✦ Gemini 2.5 Flash</div>
            <div style={{ fontSize: 11, color: "#5e6a80" }}>Cloud · Google AI</div>
          </div>
        </div>

        {/* Gemini Fields */}
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginBottom: 24 }}>
          <div>
            <div style={{ fontSize: 11, color: "#8892a4", letterSpacing: 2, marginBottom: 8, fontFamily: "'DM Mono', monospace" }}>API KEY</div>
            <input
              type="password"
              value={local.apiKey || ""}
              onChange={e => update("apiKey", e.target.value)}
              placeholder="AIza..."
              style={inputStyle}
            />
            <div style={{ fontSize: 11, color: "#3a4255", marginTop: 6 }}>
              Get yours at <a href="https://aistudio.google.com/apikey" target="_blank" rel="noreferrer" style={{ color: "#5e9eff" }}>aistudio.google.com</a>
            </div>
          </div>
        </div>

        {/* Test Result */}
        {testResult && (
          <div style={{
            padding: "10px 14px", borderRadius: 8, marginBottom: 16, fontSize: 13,
            background: testResult.ok ? "#00e5a011" : "#ff5a5a11",
            border: `1px solid ${testResult.ok ? "#00e5a033" : "#ff5a5a33"}`,
            color: testResult.ok ? "#00e5a0" : "#ff5a5a",
          }}>
            {testResult.msg}
          </div>
        )}

        {/* Actions */}
        <div style={{ display: "flex", gap: 10, justifyContent: "flex-end" }}>
          <button onClick={testConnection} disabled={testing} style={{
            padding: "9px 18px", borderRadius: 8, cursor: testing ? "wait" : "pointer",
            background: "transparent", border: "1px solid #1e2433", color: "#8892a4",
            fontSize: 13, fontFamily: "'DM Sans', sans-serif", fontWeight: 600,
            opacity: testing ? 0.6 : 1,
          }}>
            {testing ? "Testing..." : "Test Connection"}
          </button>
          <button onClick={save} style={{
            padding: "9px 24px", borderRadius: 8, cursor: "pointer", border: "none",
            background: "linear-gradient(135deg,#00e5a0,#00c47a)", color: "#0a0d14",
            fontSize: 13, fontFamily: "'DM Sans', sans-serif", fontWeight: 700,
          }}>
            Save & Close
          </button>
        </div>
      </div>
    </div>
  );
}
