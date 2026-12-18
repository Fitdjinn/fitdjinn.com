import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Features",
  description: "The full FitDjinn feature tour: vitals dashboards, glucose and CGM, insulin and IOB, medications, diet and barcode search, exercise, sleep, labs, A1C, and clinical tools.",
};

export default function Page() {
  return (
    <>
<div className="wrap">
    <section>
      <h1>Features</h1>
      <p className="lede">One dashboard for the whole picture — vitals, glucose, insulin, food, movement, sleep, and labs — with tools that help you see patterns instead of just numbers.</p>
    </section>

    <section>
      <h2>Vitals dashboards</h2>
      <p>Every vital gets its own dashboard with charts and trends over time:</p>
      <div className="grid grid-3">
        <div className="card">
          <h3>Weight</h3>
          <p>Weight with body composition — fat percentage, muscle mass, and BMI — so you can see what is actually changing.</p>
        </div>
        <div className="card">
          <h3>Blood pressure</h3>
          <p>Systolic, diastolic, and pulse, with arrhythmia detection flags on readings that need a second look.</p>
        </div>
        <div className="card">
          <h3>Heart rate</h3>
          <p>Resting and active heart rate plus heart-rate variability, charted alongside activity and sleep.</p>
        </div>
      </div>
    </section>

    <section>
      <h2>Glucose &amp; CGM</h2>
      <p>Log fingerstick readings or let your CGM do the work. FitDjinn supports Dexcom G6/G7 and Abbott FreeStyle Libre 2/3, with LibreLinkUp live sync, LibreView CSV import, and Terra as a bridge.</p>
      <ul className="checklist">
        <li>Continuous readings with trend arrows</li>
        <li>Ambulatory glucose profile (AGP) — your day, overlaid</li>
        <li>Time in range, above range, and below range</li>
        <li>Estimated average glucose from A1C</li>
        <li>Wear OS companion with glucose on your wrist</li>
      </ul>
      <p>See the <a href="/integrations#cgm">CGM integrations</a> for the full list of supported sources.</p>
    </section>

    <section>
      <h2>Insulin &amp; insulin on board</h2>
      <p>Log insulin by type, units, injection site, and carb coverage. FitDjinn tracks insulin on board (IOB) across doses, so a bolus calculation knows what is still active before suggesting more.</p>
      <p>Insulin types are handled individually — rapid, short, intermediate, long, ultra-long, and mixed insulins each have their own duration of action, rather than being treated as one generic curve.</p>
    </section>

    <section>
      <h2>Medications &amp; supplements</h2>
      <p>Dose logging, reminders, and adherence tracking for medications, plus supplement tracking — including gymnema, berberine, chromium, and more. Drug-interaction checks flag combinations worth discussing with your clinician or pharmacist.</p>
    </section>

    <section>
      <h2>Diet &amp; nutrition</h2>
      <p>Log meals with macros and micros, scan barcodes, and search a multi-source food database that combines a built-in common and restaurant catalog with USDA FoodData Central (including Survey FNDDS), Open Food Facts, Health Canada's Canadian Nutrient File, Nutritionix, Edamam, and FatSecret.</p>
      <p>Search results are deduplicated and scored across sources, so the same food doesn't show up five times with five different numbers.</p>
    </section>

    <section>
      <h2>Exercise, sleep &amp; water</h2>
      <div className="grid grid-3">
        <div className="card">
          <h3>Exercise</h3>
          <p>Cardio and strength training, with device sync from your tracker or watch.</p>
        </div>
        <div className="card">
          <h3>Sleep</h3>
          <p>Sleep stages — deep, REM, and light — with HRV and SpO2 alongside.</p>
        </div>
        <div className="card">
          <h3>Water</h3>
          <p>Daily hydration tracking, simple and quick to log.</p>
        </div>
      </div>
    </section>

    <section>
      <h2>Labs &amp; A1C</h2>
      <p>Record lab results with reference ranges, track A1C over time, and see estimated average glucose alongside your CGM data — so a lab number and a month of readings can be read together.</p>
    </section>

    <section id="clinical-tools">
      <h2>Clinical tools</h2>
      <p>These tools are built to support decisions you make with your care team. They are not a substitute for medical advice.</p>
      <div className="grid grid-2">
        <div className="card">
          <h3>Bolus calculator</h3>
          <p>Carb coverage and correction doses with insulin on board subtracted — and no bolus recommended during hypoglycemia. Confirm every dose before logging it.</p>
        </div>
        <div className="card">
          <h3>Hypoglycemia prediction</h3>
          <p>Projects your glucose trend forward from recent readings and active insulin, to flag a low before it happens.</p>
        </div>
        <div className="card">
          <h3>GKI — glucose-ketone index</h3>
          <p>Combines glucose and ketones into a single index, with ketone and DKA evaluation that treats elevated ketones seriously.</p>
        </div>
        <div className="card">
          <h3>CDS hooks</h3>
          <p>Clinical decision support that flags medication issues — for example metformin with reduced kidney function — at the point of prescribing, using your actual data.</p>
        </div>
      </div>
      <div className="callout">
        <p><strong>A note on clinical tools.</strong> Doses, thresholds, and formulas in FitDjinn are aids to tracking and discussion with your clinician. Always check a dose yourself, and talk to your clinician or pharmacist before changing your care based on anything the app shows.</p>
      </div>
    </section>

    <section id="fhir-export">
      <h2>FHIR export</h2>
      <p>Your records belong to you. FitDjinn exports health data in FHIR R4 format — observations, glucose readings, blood pressure, and more — so you can move your data to other tools, share it with a care team, or keep your own archive.</p>
    </section>

    <section>
      <h2>What about mobile?</h2>
      <p>The web app is the main FitDjinn experience, and a Wear OS companion puts glucose on your wrist. A Flutter mobile app is also in development alongside it.</p>
      <p><a href="/integrations">See integrations →</a> &nbsp;·&nbsp; <a href="https://portal.fitdjinn.com">Open the portal →</a></p>
    </section>
  </div>
    </>
  );
}
