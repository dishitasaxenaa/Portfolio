# Dishita Saxena — Portfolio

A modern, editorial-style developer portfolio built with React + Vite.

## Stack
- React 19 + Vite
- Plain modern CSS (design tokens via CSS variables, no framework)
- Fonts: Fraunces (display serif), Inter (body), JetBrains Mono (code/labels)

## Project structure
```
src/
  components/    Nav, Hero, About, Skills, Projects, Education, Achievements, Contact, Footer
  data/
    resume.js    All résumé content lives here — edit this file to update copy
  hooks/
    useReveal.js IntersectionObserver hook powering scroll reveal animations
  App.jsx
  App.css        Component-level styles
  index.css      Design tokens + global/base styles
public/
  resume-dishita-saxena.pdf   Résumé PDF served by the "Download résumé" buttons
  favicon.svg
```

## Getting started

```bash
npm install
npm run dev       # http://localhost:5173
```

## Build for production

```bash
npm run build      # outputs to dist/
npm run preview    # preview the production build locally
```

## Editing content

All résumé-derived copy (skills, projects, education, achievements, contact links) lives in
`src/data/resume.js`. Update that file and the whole site updates — no need to touch components.

To swap in a different résumé PDF, replace `public/resume-dishita-saxena.pdf` (keep the same
filename, or rename it and update `resumeFile` in `src/data/resume.js`).

## Deploying to Vercel

**Option A — Vercel CLI**
```bash
npm i -g vercel
vercel          # first deploy, follow the prompts (framework preset: Vite)
vercel --prod   # production deploy
```

**Option B — Git + Vercel dashboard**
1. Push this folder to a GitHub repo.
2. Go to https://vercel.com/new and import the repo.
3. Framework preset: **Vite**. Build command: `npm run build`. Output directory: `dist`.
4. Deploy — Vercel auto-deploys on every push to `main`.

No environment variables are required; this is a fully static site.
