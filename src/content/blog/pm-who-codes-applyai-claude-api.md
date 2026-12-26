---
title: "I'm a fintech product manager who codes: building ApplyAI with React and the Claude API"
description: "How a digital banking PM in Bangladesh built an AI job-application assistant with React and the Claude API, and what it taught me about shipping AI features that don't break."
tags: [product manager, AI, Claude API, React, LLM, fintech, Bangladesh, side project]
date: 2026-11-30
image: /blog/og/pm-who-codes-applyai-claude-api.jpg
---
> **In short:** by day I run digital lending and payment products at a bank in Bangladesh. On the side I built ApplyAI, an open-source tool that reads a CV, scores it against a job post and drafts a cover letter, using React and the Claude API. Getting the AI to answer was easy. Making it reliable is where I learned the most.

> **Update, December 2026:** the API key no longer lives in the browser. A small server function now holds it, and there is a [free demo](https://razwanabdullah.github.io/applyai/) that needs no key. The rest of this post describes the first version.

When I was job hunting in Canada after my studies, I learned how draining applications are. The same CV, rewritten again and again. A fresh cover letter for every role. A spreadsheet just to remember where I'd applied.

Years later, back home in Bangladesh, I watched friends going through the same grind.

By then I was a product manager in digital banking, where I'd seen my team take loan repayment reconciliation from days to minutes. I kept wondering what that kind of automation could do for a problem outside banking.

So I built the tool I wish I'd had back then. It's called [ApplyAI](https://github.com/razwanabdullah/applyai), and the code is public.

## Why a product manager would write code at all

Most of my week is requirement documents, test cycles and release calls. I write the "what" and the "why", and partner development teams write the code. That's the job.

ApplyAI was my chance to do the building part myself, from idea to tested release.

## What ApplyAI does

ApplyAI is a job-application assistant that runs in your browser. It has four tabs:

1. **Profile.** Upload a CV as a text or Markdown file. Claude turns it into a structured profile: name, title, skills, experience, education and a two-sentence summary.
2. **Find & Match.** Paste any job post. Claude returns a match score from 0 to 100, the top strengths, the gaps to address and a one-line honest verdict.
3. **Apply.** Generate a short, tailored cover letter for that specific role.
4. **Tracker.** Save the application and move it through Pending, Applied, Interview, Offer or Rejected. It's saved in the browser, so it survives a reload.

![Job match result in ApplyAI](https://raw.githubusercontent.com/razwanabdullah/applyai/main/docs/match.png)

The stack is deliberately small: React 18, Vite, the Anthropic Messages API called straight from the browser, and Vitest with Testing Library for tests.

## How it fits together

![ApplyAI architecture: a React app in the browser with Profile, Match, Apply and Tracker tabs, lib/claude.js calling the Claude API, lib/match.js cleaning every reply, and lib/tracker.js saving to localStorage](/blog/diagrams/applyai-architecture.svg)

The UI lives in one component. Everything that touches the model or the data sits in three small files that don't know React exists:

- `claude.js` builds the API request, handles errors and parses the reply.
- `match.js` turns whatever the model says into one fixed shape the UI can trust.
- `tracker.js` holds the tracker logic and saves it to the browser.

That split is a product decision as much as a code one. Pure functions can be tested in milliseconds, without a browser, a network or an API key.

## The real work: never trust the model's output

Asking Claude for a match score is easy. You send the profile and the job post, and ask for JSON with a score, strengths, gaps and a verdict.

The catch is that language models don't always reply in exactly the shape you ask for. They can wrap JSON in Markdown code fences, add a friendly sentence before it, return the score as the string `"85"`, return 112, or skip a field. Any of those can break a naive `JSON.parse` and leave the user staring at an error.

In banking, I'd never let an unvalidated file from a partner go straight into a core system. Model output deserves the same treatment. So ApplyAI parses defensively:

````js
export function parseModelJSON(text) {
  if (typeof text !== "string") return null;
  const cleaned = text.replace(/```(?:json)?/gi, "").trim();
  try { return JSON.parse(cleaned); } catch { /* fall through */ }
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  if (start === -1 || end <= start) return null;
  try { return JSON.parse(cleaned.slice(start, end + 1)); } catch { return null; }
}
````

Then it normalises what it gets, so the screen always receives the same shape:

```js
export function clampScore(score) {
  const n = Math.round(Number(score));
  return Number.isFinite(n) ? Math.min(100, Math.max(0, n)) : 0;
}

// asStrings keeps only non-empty strings, up to a limit
export function normalizeMatch(raw) {
  if (!raw || typeof raw !== "object") return null;
  return {
    score: clampScore(raw.score),
    strengths: asStrings(raw.strengths, 3),
    gaps: asStrings(raw.gaps, 3),
    verdict: typeof raw.verdict === "string" ? raw.verdict.trim() : "",
    jobTitle: (typeof raw.jobTitle === "string" && raw.jobTitle.trim()) || "Role",
    company: (typeof raw.company === "string" && raw.company.trim()) || "Unknown",
  };
}
```

A score of `"85"` becomes 85. A score of 112 becomes 100. A missing company becomes "Unknown". A fourth strength gets dropped. And if the API call fails completely, the user sees a clear message telling them to check their key, instead of a blank screen.

The same thinking applies to the profile. If a CV lists "SQL" and "sql ", ApplyAI keeps one. And when saved applications load, each one is checked. A corrupted or hand-edited browser store is ignored rather than crashing the app.

None of this is glamorous. It's close to what I learned automating loan repayment reconciliation at the bank: **the happy path is easy. The product is decided by how you handle the cases that don't fit.**

## Tests, because "it worked on my laptop" isn't a release plan

ApplyAI has 37 automated tests, and GitHub Actions runs them on every push, followed by a production build:

- **Unit tests** cover the API request, error messages, every JSON-parsing edge case above, score clamping, and tracker storage, including storage that's corrupt or unavailable.
- **A UI flow test** runs the whole journey in a simulated browser: paste a job, get a match, save it, reload, find it still in the tracker, then remove it. It also checks the error message when the API fails. Claude is mocked, so the tests need no API key and cost nothing to run.

As a PM, this is the part I'd point other PMs to. When you own releases at a bank, you learn that test coverage is a delivery speed tool, not a cost. The same is true for a side project with one developer.

## What I'd do differently, honestly

ApplyAI is a local, single-user tool, and I'd rather say its limits plainly:

- **The API key lives in the browser.** That's fine for a personal tool you run on your own machine, and the README warns against deploying it with a key baked in. A public version would need a small backend to hold the key.
- **CVs must be text or Markdown.** PDF and Word parsing are on the roadmap, since that's how most people actually keep their CV.
- **A match score is a guide, not a verdict.** It helps you decide where to spend effort. It doesn't replace reading the job post properly.

Next on the list are PDF and Word support and interview-question prep for each saved role.

## What building it taught me as a product manager

1. **Prototype the risky part first.** For an AI product, that isn't the UI. It's whether the model's output is reliable enough to build on.
2. **Write the guardrails as code, not as hopes.** Prompts ask nicely. Validation makes sure.
3. **Keep logic out of the UI.** It makes testing cheap, and cheap testing makes change safe.
4. **Be honest about limits.** Users, and engineers reviewing your code, trust a tool more when it says what it can't do.

I still spend most of my time on banking products, not code.

If you're a product manager thinking about learning to build, start small and ship something real. If you're an engineer, the code is on [GitHub](https://github.com/razwanabdullah/applyai), and I'd welcome a review. More of my work is at [razwanabdullah.github.io](https://razwanabdullah.github.io).
