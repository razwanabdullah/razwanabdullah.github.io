---
title: ApplyAI, an AI job application assistant
summary: Upload a resume and paste a job posting. ApplyAI scores the match, lists your strengths and gaps, writes a tailored cover letter, and tracks every application.
domain: AI tools
stack: [React 18, Vite 5, Claude API, JavaScript]
order: 2
links:
  demo: https://razwanabdullah.github.io/applyai/
  repo: https://github.com/razwanabdullah/applyai
image:
  src: /projects/applyai-tracker.jpg
  alt: The ApplyAI application tracker with totals, average match and a table of applications
  caption: The Tracker tab, shown with the app's built-in sample applications.
metrics:
  - { value: '0–100', label: 'match score for any job posting' }
  - { value: '4', label: 'steps: profile, match, apply, track' }
snippet:
  file: applyai/src/App.jsx
  code: |
    const result = await callClaudeJSON(
      "You are a job match analyst. Be precise and data-driven.",
      `Return JSON with:
       - score (0-100 integer)
       - strengths (3 short strings)
       - gaps (2-3 short strings)
       - verdict (one honest sentence)
       CANDIDATE: ${profile}
       JOB POSTING: ${job}`);
architecture:
  - { name: 'Profile', detail: 'Resume parsed into skills, experience, education' }
  - { name: 'Find & match', detail: 'Score, strengths, gaps, verdict' }
  - { name: 'Apply', detail: 'Tailored cover letter for that role' }
  - { name: 'Tracker', detail: 'Pending, Applied, Interview, Offer, Rejected' }
---

## The idea

Applying for jobs means reading every posting closely, working out whether you fit, and rewriting a cover letter each time. ApplyAI does the slow parts, so you can spend your time on the roles that fit best.

## How it works

1. **Profile.** Upload a resume and Claude turns it into a structured profile: skills, experience, education and a two-line summary.
2. **Find & match.** Paste a posting from LinkedIn, Bdjobs, Indeed, Greenhouse or Lever. You get a 0 to 100 score, your top strengths, the gaps to address and an honest one-line verdict.
3. **Apply.** One click writes a short cover letter tailored to that role.
4. **Track.** Save the application and move it through Pending, Applied, Interview, Offer or Rejected.

## Decisions I made

- **Ask the model for JSON, not prose.** Every analysis step asks Claude for a fixed set of fields, then parses them. That makes the score, strengths and gaps easy to show as a score ring and lists, and if a reply can't be parsed the app shows a clear message instead of breaking.

```javascript
async function callClaudeJSON(systemPrompt, userMessage) {
  const text = await callClaude(
    systemPrompt + "\n\nRespond ONLY with valid JSON. No markdown, no backticks, no extra text.",
    userMessage);
  try { return JSON.parse(text.replace(/```json|```/g, "").trim()); }
  catch { return null; }
}
```

- **The API key never reaches the browser.** The page sends only the prompt to `/api/claude`, a small server function that checks the request and adds the key. It runs inside the Vite dev server locally, so the key stays on my machine.
- **A free public demo.** The live demo on GitHub Pages makes no AI calls: it fills in a sample CV and job and shows sample results made for them, so anyone can click through the whole app without a key and without using anyone's credits.
- **Honest scoring.** The prompt asks for gaps and a candid verdict as well as strengths, so the score is useful rather than flattering.

## What's next

PDF and Word resume parsing, applications saved between sessions, and interview prep questions for each saved role.
