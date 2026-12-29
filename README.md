# Mohammed Ferwana · Portfolio

**Personal website of a software engineer, in English and Arabic. The projects appear one by one on a moving stage.**

![Next.js 16](https://img.shields.io/badge/Next.js_16-000000?logo=nextdotjs&logoColor=white)
![React 19](https://img.shields.io/badge/React_19-61DAFB?logo=react&logoColor=black)
![Vercel](https://img.shields.io/badge/Vercel-000000?logo=vercel&logoColor=white)

**[Visit the live site](https://ferwanadev.vercel.app)**

---

## Pages

| Address | Content |
|---------|---------|
| `/` and `/ar` | The stage: introduction, seven projects, how work starts, WhatsApp |
| `/projects/<slug>` and `/ar/projects/<slug>` | Problem, what was built, role, images and technical details of one project |

The stage moves with scrolling. With reduced motion, or without JavaScript, the same content is a normal page.

## Quality gates

Every push to `main` and `develop` runs `.github/workflows/ci.yml`:

1. ESLint
2. Unit tests for the content, the addresses and the stage math (`node --test`)
3. Production build
4. Facts check: blocks unverifiable or inflated wording
5. Playwright tests with axe accessibility checks
6. Lighthouse CI

## Tech stack

Next.js 16 (App Router), React 19 and plain CSS. No animation or component library. Hosted on Vercel.

## Project structure

```text
src/
├── app/          # (en) and ar routes, one root layout per language, site.css
├── components/   # layout, stage, home, project, shared
├── data/         # work.mjs (project facts) and content/ (every word, per language)
└── lib/          # addresses, stage math, fonts
scripts/          # facts check, project screenshots, resume PDF
tests/e2e/        # Playwright tests
```

To add a project, add one entry to `src/data/work.mjs` and its text to `src/data/content/en.mjs` and `ar.mjs`.

## Run locally

```bash
git clone https://github.com/ferwanadev/mohammed-ferwana-portfolio.git
cd mohammed-ferwana-portfolio
npm install
npm run dev        # http://localhost:3000
```

| Command | Purpose |
|---------|---------|
| `npm run build` | Production build |
| `npm run lint` | Lint the code |
| `npm test` | Unit tests |
| `npm run test:e2e` | End-to-end and accessibility tests |
| `npm run check:facts` | Content facts check |
| `npm run build:resume` | Rebuild the resume PDF |

## Contact

[LinkedIn](https://www.linkedin.com/in/mohammed-ferwana) · [GitHub](https://github.com/ferwanadev) · mohammedferwana2@gmail.com

Mohammed Ferwana, Backend Engineer

https://ferwanadev.vercel.app
