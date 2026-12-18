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

`NEXT_PUBLIC_BASE_PATH` is empty for local dev and for production: the
custom domain `fitdjinn.com` serves the site at `/`, so no base-path prefix
is needed. (It would only be set to `/fitdjinn.com` if the site were served
from `https://fitdjinn.github.io/fitdjinn.com/` without a custom domain.)

## Publishing

GitHub Pages is configured as **GitHub Actions** source (Settings → Pages)
with custom domain `fitdjinn.com`. On every push to `main`,
`.github/workflows/deploy.yml` runs `npm ci`, builds the static export, and
deploys `out/` to Pages.

## Content rules

All claims on the site come from the FitDjinn app README
(`Fitdjinn/fitdjinn_main`) and the app's own code. The site deliberately
makes no pricing, testimonial, user-count, or compliance claims. The app
itself is in private development — the site links to the GitHub organisation
(https://github.com/Fitdjinn) and says so plainly, rather than promising
public source access or a signup.
