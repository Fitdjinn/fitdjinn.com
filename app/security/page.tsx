import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security & Privacy",
  description: "How FitDjinn handles your health data: your own Supabase instance, authentication, row-level security, and an honest account of ongoing security work.",
};

export default function Page() {
  return (
    <>
<div className="wrap">
    <section>
      <h1>Security &amp; privacy</h1>
      <p className="lede">Health data is sensitive, and FitDjinn is built around that fact: your data lives in your own Supabase instance, access is controlled per user, and security work is ongoing — not finished, and not hidden.</p>
    </section>

    <section>
      <h2>Where your data lives</h2>
      <p>FitDjinn is self-hosted. Your health records are stored in <strong>your own Supabase instance</strong> (PostgreSQL, with Auth, Edge Functions, Realtime, and Storage) — not on a FitDjinn server. There is no central FitDjinn database holding your readings. If you run the app locally, your data stays on your own infrastructure.</p>
      <p>Device integrations connect to the services you choose — Dexcom, Libre, Withings, Terra, and the rest — and those services hold whatever data their own terms describe. FitDjinn does not sell or share your data.</p>
    </section>

    <section>
      <h2>How access is controlled</h2>
      <ul>
        <li><strong>Authentication:</strong> sign in through Supabase Auth. API routes and edge functions check the caller's identity before returning or writing health data.</li>
        <li><strong>Row-level security:</strong> database policies are designed so each user can only read and write their own rows — your glucose readings, medications, and logs are isolated to your account.</li>
        <li><strong>Service-role separation:</strong> the service-role key is server-side only and is never shipped to the browser. The key the browser sees is the anonymous key, which is limited by row-level security.</li>
        <li><strong>Watch access:</strong> the Wear OS companion uses scoped, expiring API tokens rather than your login credentials.</li>
      </ul>
    </section>

    <section>
      <h2>Honest status: security is being actively hardened</h2>
      <p>An independent security audit of the app found real issues — including authentication gaps in some sync and export paths, overly broad database access, and clinical-safety problems in dose calculations. Fixes for all of the audit's findings have been built and are currently <strong>in review as PR #3</strong> in the app repository. They are not merged yet, and this site will not claim otherwise.</p>
      <p>What that means in practice:</p>
      <ul>
        <li>If you run the app from the current main branch, it does <strong>not</strong> yet contain those fixes.</li>
        <li>Review the fixes, run the app behind your own access controls, and keep your Supabase credentials — especially the service-role key — secret.</li>
        <li>Rotate any credential that has ever been shared, committed, or exposed.</li>
      </ul>
      <div className="callout">
        <p><strong>No compliance claims.</strong> FitDjinn makes no claim of HIPAA compliance, certification, or regulatory approval. It is a personal tracking tool built by a small team, and it should be treated as such.</p>
      </div>
    </section>

    <section>
      <h2>What you can do</h2>
      <ul>
        <li>Use a strong, unique password and keep your Supabase service-role key out of any client-side code or public repository.</li>
        <li>Enable only the device integrations you use, and revoke connections you no longer need.</li>
        <li>Keep the app updated once the security fixes in review are merged.</li>
      </ul>
      <p>If you find a security problem in FitDjinn, report it through the FitDjinn organisation on GitHub: <a href="https://github.com/Fitdjinn">github.com/Fitdjinn</a>.</p>
    </section>
  </div>
    </>
  );
}
