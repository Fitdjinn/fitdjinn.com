import type { Metadata } from "next";

export const metadata: Metadata = {
  title: { absolute: "FitDjinn — Your Comprehensive Personal Health Dashboard" },
  description: "FitDjinn tracks diet, exercise, vitals, medications, glucose, A1C, insulin, and supplements in one dashboard, with CGM and device sync, clinical calculators, and FHIR export.",
};

export default function Page() {
  return (
    <>
<section className="hero">
    <div className="wrap hero-grid">
      <div>
        <span className="eyebrow">Personal health dashboard</span>
        <h1>Your health, in one place.</h1>
        <p className="lede">FitDjinn is a comprehensive personal health dashboard — track diet, exercise, vitals, medications, glucose, A1C, insulin, and supplements, with seamless sync from your devices.</p>
        <div className="cta-row">
          <a className="btn btn-amber" href="/features">See what it does</a>
          <a className="btn btn-ghost" href="/docs">Get started</a>
        </div>
        <p className="hero-note">FitDjinn is in private development. Your data lives in your own Supabase instance — not on our servers.</p>
      </div>
      <figure className="hero-art">
        <svg viewBox="0 0 420 260" role="img" aria-label="Illustration of a glucose trend line over a day, with a shaded target range">
          <rect x="0" y="0" width="420" height="260" rx="12" fill="#ffffff" opacity="0.06"/>
          <rect x="28" y="52" width="364" height="118" rx="8" fill="#fef3c7" opacity="0.18"/>
          <text x="36" y="44" fill="#d7ece9" fontSize="12" fontFamily="sans-serif">Glucose — today</text>
          <text x="36" y="66" fill="#fef3c7" fontSize="11" fontFamily="sans-serif">Target 70–180 mg/dL</text>
          <path d="M28 210 L70 190 L112 205 L154 160 L196 175 L238 120 L280 140 L322 95 L364 115 L392 85" fill="none" stroke="#fef3c7" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round"/>
          <circle cx="322" cy="95" r="5" fill="#d97706"/>
          <text x="36" y="240" fill="#d7ece9" fontSize="12" fontFamily="sans-serif">142 mg/dL · steady · 2:40 pm</text>
          <text x="330" y="240" fill="#d7ece9" fontSize="12" fontFamily="sans-serif">AGP · 78% in range</text>
        </svg>
        <figcaption>Glucose trends, time in range, and daily patterns — at a glance.</figcaption>
      </figure>
    </div>
  </section>

  <div className="wrap">
    <section>
      <h2>Everything you track, together</h2>
      <p className="lede">No more scattered apps and notebooks. FitDjinn brings your daily health picture into a single dashboard.</p>
      <div className="grid grid-3">
        <div className="card">
          <div className="icon" aria-hidden="true">🩸</div>
          <h3>Glucose &amp; CGM</h3>
          <p>Fingerstick readings and continuous glucose, with trend arrows, daily patterns (AGP), and time-in-range views. Dexcom G6/G7 and FreeStyle Libre 2/3 supported.</p>
        </div>
        <div className="card">
          <div className="icon" aria-hidden="true">💉</div>
          <h3>Insulin &amp; medications</h3>
          <p>Log insulin by type, units, injection site, and carb coverage, with insulin-on-board tracking. Medications include dose logging, reminders, and adherence tracking.</p>
        </div>
        <div className="card">
          <div className="icon" aria-hidden="true">🍽️</div>
          <h3>Diet &amp; nutrition</h3>
          <p>Macros and micros, barcode scanning, restaurant foods, and a multi-source food search — USDA, Open Food Facts, Health Canada, and more.</p>
        </div>
        <div className="card">
          <div className="icon" aria-hidden="true">🩺</div>
          <h3>Vitals</h3>
          <p>Weight with body composition, blood pressure with pulse and arrhythmia detection, resting and active heart rate, and heart-rate variability.</p>
        </div>
        <div className="card">
          <div className="icon" aria-hidden="true">😴</div>
          <h3>Sleep, exercise &amp; water</h3>
          <p>Sleep stages with HRV and SpO2, cardio and strength training with device sync, and daily hydration tracking.</p>
        </div>
        <div className="card">
          <div className="icon" aria-hidden="true">📊</div>
          <h3>Labs &amp; A1C</h3>
          <p>A1C with estimated average glucose, lab results with reference ranges, and long-term trends across every metric.</p>
        </div>
      </div>
    </section>

    <section>
      <h2>Built for real diabetes care</h2>
      <div className="grid grid-2">
        <div className="card">
          <span className="tag">Clinical tools</span>
          <h3>Calculators that help, not guess</h3>
          <p>Bolus calculator with insulin-on-board, hypoglycemia prediction, GKI (glucose-ketone index), and CDS hooks that flag medication issues — all designed to support, never replace, your clinician's judgement.</p>
          <p><a href="/features#clinical-tools">Explore the clinical tools →</a></p>
        </div>
        <div className="card">
          <span className="tag tag-amber">Your data, your hands</span>
          <h3>Export in FHIR R4</h3>
          <p>Take your data with you. FitDjinn exports observations and health records in FHIR R4 format, so your records can move with you to other tools and care teams.</p>
          <p><a href="/features#fhir-export">How export works →</a></p>
        </div>
      </div>
    </section>

    <section>
      <h2>Works with the devices you already wear</h2>
      <p>Terra, Dexcom, FreeStyle Libre, Withings, Tidepool, and more — FitDjinn pulls readings in automatically so logging doesn't depend on remembering.</p>
      <ul className="strip">
        <li>Terra</li>
        <li>Dexcom G6 / G7</li>
        <li>FreeStyle Libre 2 / 3</li>
        <li>Withings</li>
        <li>Tidepool</li>
        <li>USDA FoodData Central</li>
        <li>Open Food Facts</li>
      </ul>
      <p style={{marginTop: "1rem"}}><a href="/integrations">See all integrations →</a></p>
    </section>

    <section>
      <h2>Security is part of the product</h2>
      <p>Your health data is stored in your own Supabase instance, protected by authentication and row-level security. Security work is ongoing and in the open — see the <a href="/security">security page</a> for an honest account of where things stand, including fixes currently in review.</p>
    </section>

    <section>
      <h2>Get started</h2>
      <p>FitDjinn is a self-hosted app: a Next.js frontend backed by Supabase. If you can run Node and Docker, you can run FitDjinn locally in a few steps.</p>
      <div className="cta-row">
        <a className="btn btn-teal" href="/docs">Read the getting-started guide</a>
        <a className="btn btn-outline" href="https://github.com/Fitdjinn">FitDjinn on GitHub</a>
      </div>
      <p style={{marginTop: "1rem", fontSize: "0.92rem", color: "var(--muted)"}}>The app itself is in private development; the GitHub link goes to the FitDjinn organisation. There is no public signup yet — see the <a href="/faq">FAQ</a>.</p>
    </section>
  </div>
    </>
  );
}
