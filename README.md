# arkodeep-portfolio

A full-screen, animated slide-show portfolio for **Arkodeep Banerjee** — Computer Science & Data Science undergraduate at RV College of Engineering.

Eight slides — Home, About, Education, Experience, Projects, Achievements, Skills & Languages, Contact — navigated with arrow keys, the scroll wheel, touch swipes, the side dots or the bottom arrows. A progress bar tracks your place, and the current slide is kept in the URL (`/?slide=projects`), so links land on the right slide.

## Tech stack

- **React 19 + TypeScript**
- **Vite** with **TanStack Start / TanStack Router** (file-based routing, server-rendered HTML for SEO)
- **Tailwind CSS v4** (design tokens in `src/styles.css`)
- **Framer Motion** for slide transitions and staggered reveals
- **lucide-react** icons, **sonner** toasts

Frontend only: no database, no API keys, no environment variables.

## Run locally

```bash
npm install
npm run dev
```

Then open the URL printed in the terminal (usually http://localhost:8080).

Other scripts:

```bash
npm run build     # production build
npm run preview   # preview the production build
npm run lint      # lint
npm test          # tests
```

## Edit the content

All text lives in **`src/data/portfolio.ts`** — name, links, about, education, experience, projects, achievements, skills and languages. Edit that file (you can do it right in GitHub's web editor) and every slide updates.

- To feature a different project, set `featured: true` on it (it gets the gradient border and **Winner** badge).
- To add a GitHub button to a project, set its `repo` URL.
- To replace the resume, overwrite **`public/resume.pdf`**.

## Project structure

```text
public/
  resume.pdf              Downloadable resume
src/
  data/portfolio.ts       All site content
  components/
    deck/                 Slide engine: navigation, transitions, progress, dots, theme toggle
    slides/               One component per slide
    ui/                   Button + toast primitives
  routes/
    __root.tsx            HTML shell, fonts, theme bootstrapping
    index.tsx             The portfolio page + SEO tags
  styles.css              Design tokens (colors, gradient, glass, typography)
```

## Design

Dark-first (near-black navy) with a single indigo → cyan accent gradient, glass cards, soft glows and a slowly drifting ambient background. A light theme is available from the toggle in the top-right; the choice is remembered. Animations respect the visitor's `prefers-reduced-motion` setting.

## Deploy on Vercel

1. Push this repo to GitHub.
2. In Vercel, click **Add New → Project** and import the repo.
3. Keep the defaults (Framework: *Other*, build command `npm run build`) and deploy.

The build uses Nitro, which detects Vercel automatically and outputs a Vercel-ready bundle. `vercel.json` adds a catch-all rewrite so any deep link falls back to the portfolio page.
