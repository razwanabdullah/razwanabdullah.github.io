# Razwan Abdullah · Portfolio

**Live site:** [razwanabdullah.github.io](https://razwanabdullah.github.io)

My personal portfolio: project case studies from digital banking (PrimeAgrim nano-loans, Hishabee MSME lending, digital account opening), my AI and data projects, blog posts and my CV. Built with [Astro](https://astro.build) as a static site and deployed to GitHub Pages by GitHub Actions on every push.

## Tech stack
Astro · TypeScript · Markdown content collections · GitHub Actions · GitHub Pages · Cloudflare Web Analytics (cookie-free)

## Edit content
- Name, links, skills: `src/site.config.ts`
- Projects: one Markdown file per project in `src/content/projects/` (front matter holds stack, links, metrics, architecture steps; body holds problem, code, trade-offs, results)
- Notes: Markdown files in `src/content/notes/`
- CV: put `cv.pdf` in `public/`
- Set `placeholder: false` (or remove the line) once a page is real.

## Run locally
    npm install
    npm run dev      # http://localhost:4321
    npm run build    # outputs dist/

## Deploy (GitHub Pages)
1. Push to a repo named `razwanabdullah.github.io` (or any repo; then set `BASE=/<repo>` in the workflow env).
2. Repo Settings > Pages > Source: GitHub Actions.
3. Every push to `main` runs `.github/workflows/deploy.yml`.

## Licence
The source code is MIT (see [LICENSE](LICENSE)). The written content, case studies, CV and images are © Razwan Abdullah.
