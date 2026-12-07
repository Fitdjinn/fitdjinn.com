import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "FAQ",
  description: "Frequently asked questions about FitDjinn: what it is, which devices it works with, whether it replaces medical advice, where your data is stored, and how to get access.",
};

export default function Page() {
  return (
    <>
<div className="wrap">
    <section>
      <h1>Frequently asked questions</h1>
      <p className="lede">Short answers to the questions people ask most about FitDjinn.</p>
    </section>

    <section>
      <details>
        <summary>What is FitDjinn?</summary>
        <p>FitDjinn is a comprehensive personal health dashboard. It tracks diet, exercise, vitals, medications, glucose, A1C, insulin, and supplements in one place, with sync from CGMs, wearables, scales, and food databases — plus clinical tools like a bolus calculator and hypoglycemia prediction.</p>
      </details>

      <details>
        <summary>What devices does it work with?</summary>
        <p>Dexcom G6/G7 and Abbott FreeStyle Libre 2/3 for CGM; Withings Body+ scales and BPM Connect blood-pressure cuffs; Tidepool for pumps, CGM, and fingerstick data; and Terra, which aggregates Fitbit, Garmin, Apple Health, Oura, Whoop, Samsung, Polar, and more. There is also a Wear OS companion for glucose on your wrist. See the <a href="/integrations">integrations page</a> for the full list.</p>
      </details>

      <details>
        <summary>Does FitDjinn replace medical advice?</summary>
        <p>No. FitDjinn is a tracking tool. Its calculators and predictions are aids for you and your care team — they do not diagnose, prescribe, or replace a clinician. Always check a dose yourself and talk to your clinician or pharmacist before changing your care based on anything the app shows.</p>
      </details>

      <details>
        <summary>Where is my data stored?</summary>
        <p>In your own Supabase instance. FitDjinn is self-hosted: there is no central FitDjinn server holding your health records. Access is controlled by Supabase Auth and row-level security, so each user can only see their own data. Read more on the <a href="/security">security page</a>.</p>
      </details>

      <details>
        <summary>Is FitDjinn open source? How do I get access?</summary>
        <p>The app itself is in private development in the FitDjinn organisation on GitHub — it is not public, and there is no public signup, beta program, or waitlist. This website is the public face of the project; the organisation page is at <a href="https://github.com/Fitdjinn">github.com/Fitdjinn</a>.</p>
      </details>

      <details>
        <summary>Does it cost anything?</summary>
        <p>There is no pricing to announce. FitDjinn is in private development and is not offered as a paid service.</p>
      </details>

      <details>
        <summary>Can I export my data?</summary>
        <p>Yes. FitDjinn exports health records in FHIR R4 format, so your observations and other data can move with you to other tools and care teams.</p>
      </details>

      <details>
        <summary>Is my data shared with anyone?</summary>
        <p>FitDjinn does not sell or share your data. The device and food services you connect — Dexcom, Libre, Withings, Terra, USDA, and the rest — hold whatever data their own terms describe, and you enable each integration yourself.</p>
      </details>

      <details>
        <summary>Is FitDjinn secure?</summary>
        <p>Security is being actively worked on. An independent audit found real issues, and fixes for all of them are currently in review (PR #3 in the app repository) — not yet merged. The <a href="/security">security page</a> gives the honest current status, including what to do if you run the app today.</p>
      </details>

      <details>
        <summary>What do I need to run it myself?</summary>
        <p>Node.js 20+, pnpm 12+, the Supabase CLI, and Docker for local Supabase. The full steps are in the <a href="/docs">getting-started guide</a>.</p>
      </details>
    </section>
  </div>
    </>
  );
}
