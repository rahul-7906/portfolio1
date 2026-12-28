# RAHUL — THE SERIES

A cinematic, streaming-inspired personal portfolio for **Rahul Melkani** — First-Year B.Tech CSE student at Graphic Era Hill University, Haldwani, and Web Developer.

> Personal portfolio with a fictional streaming-platform aesthetic. Not affiliated with any streaming service.

## Run locally

Requires **Node.js 18+**.

```bash
npm install
npm run dev
```

Build for production (outputs static files to `dist/`):

```bash
npm run build
npm run preview
```

## Updating as you grow through B.Tech

**Every single fact lives in one file: [`src/data/portfolio.ts`](src/data/portfolio.ts).**

| To update… | Edit |
| --- | --- |
| Bio, email, LinkedIn, GitHub, tagline | `profile` |
| Add a new project | Add an entry to `projects` (`liveUrl`, `github`, or `privateRepo: true`) |
| Add certifications (rail appears automatically) | `certifications` |
| Add awards or hackathons | `achievements` |
| Update skills & where they're used | `skillCategories`, `skillEvidence` |
| Add future semesters / internships | `seasons` |
| Attach a downloadable PDF resume | Copy PDF to `public/assets/` and set `profile.resumePdf` |
| Replace your portrait photo | Replace `source-assets/rahul-portrait.jpg` and run `npm run images` |

## Deploying on a `.xyz` domain

- **Vercel / Netlify / Cloudflare Pages**: Connect this repo, build command `npm run build`, output directory `dist`. Then attach your `.xyz` custom domain in project settings (HTTPS is automatic).
