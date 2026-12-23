# Kingsley Anaab: portfolio

My personal website. I'm Kingsley Anaab, a software engineer and web developer in Accra, Ghana. It covers selected projects, experience, education, technical skills and how AI fits into the way I work.

Live site: https://kingsleyanaab.vercel.app

## Features

- A dedicated page for each project, with the problem, features, contribution, stack and links
- Every page is written to static HTML at build time, then hydrated by React
- Titles, descriptions, social previews, structured data, sitemap and robots.txt generated from the same project data
- Responsive layout, keyboard navigation and reduced-motion support

## Technologies

React, TypeScript, Vite, Tailwind CSS, Framer Motion, React Router and Lucide.

## Run it locally

Requires Node.js 22 or newer.

```bash
npm install
npm run dev       # http://localhost:5200
npm run build     # type check, build and prerender into dist/
npm run preview   # serve the build on http://localhost:5201
```

## Where things live

| Path | Contents |
| --- | --- |
| `src/data` | Profile, projects, skills, process and interests. Edit these to change the content. |
| `src/sections` | Sections of the home page |
| `src/pages` | Home, project and not-found pages |
| `src/lib/seo.ts` | Metadata and structured data |
| `scripts/prerender.mjs` | Static HTML, sitemap and robots.txt |
| `public/work` | Project screenshots, at 800 and 1600 pixels wide |

## Deployment

Hosted on Vercel, which builds the `main` branch with `npm run build` and serves `dist`. No environment variables are needed. If the domain changes, update `SITE_URL` in `src/data/profile.ts`.
