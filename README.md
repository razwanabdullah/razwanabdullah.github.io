# Razwan Abdullah · Portfolio

Astro static site: home, project case studies, and notes. Deploys to GitHub Pages.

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
