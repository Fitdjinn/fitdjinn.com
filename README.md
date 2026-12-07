# fitdjinn.com

Public marketing and documentation website for FitDjinn — your comprehensive personal health dashboard.

## What this is

A plain static site: HTML + CSS, no build step, no framework, no external fonts or CDNs. It is served by GitHub Pages straight from this branch.

## Publishing

GitHub Pages is configured as **Deploy from a branch**, branch `main`, folder `/ (root)`. Every push to `main` redeploys the site. The `.nojekyll` file disables Jekyll processing so files are served exactly as written.

## Pages

- `index.html` — home: hero, what FitDjinn tracks, feature highlights, integrations strip, security note
- `features.html` — full feature tour (vitals, glucose/CGM, insulin, medications, diet, exercise, sleep, labs, clinical tools, FHIR export)
- `integrations.html` — every integration, grouped by category
- `docs.html` — getting started: prerequisites, install, environment variables, project structure
- `security.html` — honest security and privacy page
- `faq.html` — frequently asked questions
- `styles.css` — shared stylesheet for all pages

## Content rules

All claims on the site come from the FitDjinn app README (`Fitdjinn/fitdjinn_main`) and the app's own code. The site deliberately makes no pricing, testimonial, user-count, or compliance claims. The app itself is in private development — the site links to the GitHub organisation (https://github.com/Fitdjinn) and says so plainly, rather than promising public source access or a signup.

## Local preview

```bash
python3 -m http.server 8000
# then open http://localhost:8000/
```
