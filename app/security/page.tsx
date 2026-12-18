import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Security & Privacy",
  description: "How FitDjinn handles your health data: portal access, authentication, row-level security, and an honest account of ongoing security work.",
};

export default function Page() {
  return (
    <>
<div className="wrap">
    <section>
      <h1>Security &amp; privacy</h1>
      <p className="lede">Health data is sensitive, and FitDjinn is built around that fact: you access your dashboard through the portal, access is controlled per user, and security work is ongoing — not finished, and not hidden.</p>
    </section>

    <section>
      <h2>Access through the portal</h2>
      <p>FitDjinn is hosted by us at our data center and provided through the portal at <a href="https://portal.fitdjinn.com">portal.fitdjinn.com</a> — there is nothing to install or run yourself. It is a central service: you sign in to the portal to open your dashboard, and your health records are stored on our server, with access controlled per user.</p>
      <p>Device integrations connect to the services you choose — Dexcom, Libre, Withings, Terra, and the rest — and those services hold whatever data their own terms describe. FitDjinn does not sell or share your data.</p>
    </section>

    <section>
      <h2>How access is controlled</h2>
      <ul>
        <li><strong>Authentication:</strong> you sign in to the portal, and API routes and edge functions check the caller's identity before returning or writing health data.</li>
        <li><strong>Row-level security:</strong> database policies are designed so each user can only read and write their own rows — your glucose readings, medications, and logs are isolated to your account.</li>
        <li><strong>Credential separation:</strong> privileged database credentials stay server-side and are never shipped to the browser; browser access is limited by row-level security.</li>
        <li><strong>Watch access:</strong> the Wear OS companion uses scoped, expiring API tokens rather than your login credentials.</li>
      </ul>
    </section>

    <section>
      <h2>Honest status: security is being actively hardened</h2>
      <p>An independent security audit of the app found real issues — including authentication gaps in some sync and export paths, overly broad database access, and clinical-safety problems in dose calculations. Fixes for all of the audit's findings have been built and are currently <strong>in review as PR #3</strong> in the app repository. They are not merged yet, and this site will not claim otherwise.</p>
      <p>Until those fixes are merged, this page will not claim the work is done — and it will be updated when they land.</p>
      <div className="callout">
        <p><strong>No compliance claims.</strong> FitDjinn makes no claim of HIPAA compliance, certification, or regulatory approval. It is a personal tracking tool built by a small team, and it should be treated as such.</p>
      </div>
    </section>

    <section>
      <h2>What you can do</h2>
      <ul>
        <li>Use a strong, unique password for your portal account, and sign out on shared devices.</li>
        <li>Connect only the device integrations you use, and revoke connections you no longer need.</li>
      </ul>
      <p>If you find a security problem in FitDjinn, report it through the FitDjinn organisation on GitHub: <a href="https://github.com/Fitdjinn">github.com/Fitdjinn</a>.</p>
    </section>
  </div>
    </>
  );
}
