# fitdjinn.com

Public marketing and documentation website for FitDjinn — your comprehensive
personal health dashboard. A static Next.js site (App Router, TypeScript,
Tailwind CSS) whose theme tokens come from the FitDjinn app itself
(`Fitdjinn/fitdjinn_main`, `apps/web/src/app/globals.css` and
`apps/web/tailwind.config.ts`): teal primary (`173 80% 36%`, teal-600),
`--radius: 0.5rem`, and the shadcn-style HSL variables. The app uses Inter
via `next/font/google`; this site uses the system font stack instead so it
stays self-contained with no external font fetch.

## Pages

- `/` — home: hero, what FitDjinn tracks, feature highlights, integrations strip, security note
- `/features` — full feature tour (vitals, glucose/CGM, insulin, medications, diet, exercise, sleep, labs, clinical tools, FHIR export)
- `/integrations` — every integration, grouped by category
- `/docs` — getting started: prerequisites, install, environment variables, project structure
- `/security` — honest security and privacy page
- `/faq` — frequently asked questions

## Local development

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # static export into out/
```

`NEXT_PUBLIC_BASE_PATH` is empty for local dev. The deploy workflow sets it
to `/fitdjinn.com`, because GitHub Pages serves this repo at
`https://fitdjinn.github.io/fitdjinn.com/` until a custom domain exists.

## Publishing

GitHub Pages is configured as **GitHub Actions** source (Settings → Pages).
On every push to `main`, `.github/workflows/deploy.yml` runs `npm ci`, builds
with `NEXT_PUBLIC_BASE_PATH=/fitdjinn.com`, and deploys `out/` to Pages.

> Note: the workflow file cannot be pushed through the GitHub API — the Muse
> GitHub App lacks the `workflows` permission, so a tree touching
> `.github/workflows/` is rejected with 403. Add `.github/workflows/deploy.yml`
> via the GitHub web UI, and switch the repo's Pages source from "Deploy from
> a branch" to "GitHub Actions" in Settings → Pages. The previous static HTML
> version of the site (commit `679a5748`) is replaced by this build.

## Content rules

All claims on the site come from the FitDjinn app README
(`Fitdjinn/fitdjinn_main`) and the app's own code. The site deliberately
makes no pricing, testimonial, user-count, or compliance claims. The app
itself is in private development — the site links to the GitHub organisation
(https://github.com/Fitdjinn) and says so plainly, rather than promising
public source access or a signup.
