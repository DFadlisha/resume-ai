# Resume.AI — ATS Optimizer

An AI-powered resume optimizer that helps you beat ATS systems and land more interviews.

## Features

- 📄 **Upload PDF, DOCX, or TXT** resume files
- ⚡ **ATS Score Analysis** — keyword match %, format score, overall grade
- ✨ **AI-Enhanced Resume** — rewrites your resume with missing keywords woven in naturally
- 🔄 **Re-score After Editing** — edit the enhanced resume and get a fresh ATS score
- 📝 **Cover Letter Generator** — tailored cover letter from your resume + job description
- 🎤 **Interview Prep** — predicted questions with answer strategies
- 🎯 **Job Title Matcher** — best-fit roles based on your skills

## Getting Started

### 1. Install dependencies
```bash
npm install
```

### 2. Set up your API key
```bash
cp .env.example .env
```
Then edit `.env` and add your Anthropic API key:
```
VITE_ANTHROPIC_API_KEY=sk-ant-...
```
Get your key at https://console.anthropic.com

### 3. Run the dev server
```bash
npm run dev
```

### 4. Build for production
```bash
npm run build
```

## Tech Stack

| Tool | Purpose |
|------|---------|
| React 18 + Vite | UI framework & build tool |
| PDF.js | Extract text from PDF resumes |
| Mammoth.js | Extract text from DOCX resumes |
| Anthropic Claude API | All AI features |
| DM Sans + DM Mono | Typography (Google Fonts) |

## Project Structure

```
src/
├── components/     # Reusable UI components
├── pages/          # Top-level page views
├── tabs/           # Results tab panels
├── utils/          # API helpers & file extractors
└── styles/         # Global CSS
```

## ⚠️ Note on API Key Security

This app calls the Anthropic API directly from the browser using `VITE_ANTHROPIC_API_KEY`.
This is fine for local development and personal use, but **do not deploy publicly** without
setting up a backend proxy to protect your API key.
