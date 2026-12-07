import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Documentation",
  description: "FitDjinn getting-started guide: prerequisites, installation, environment variables, and project structure for running the app locally with Supabase.",
};

export default function Page() {
  return (
    <>
<div className="wrap">
    <section>
      <h1>Documentation</h1>
      <p className="lede">FitDjinn is a self-hosted app: a Next.js frontend backed by Supabase (PostgreSQL, Auth, Edge Functions, Realtime, and Storage). This guide covers running it locally.</p>
      <div className="callout teal">
        <p><strong>Where the code lives.</strong> The app itself is in private development in the FitDjinn organisation on GitHub. This site documents it; the app repository is not public. See the <a href="/faq">FAQ</a> for how to get access.</p>
      </div>
    </section>

    <section>
      <h2>Prerequisites</h2>
      <ul>
        <li>Node.js 20+</li>
        <li>pnpm 12+</li>
        <li>Supabase CLI</li>
        <li>Docker (for local Supabase)</li>
      </ul>
    </section>

    <section>
      <h2>Installation</h2>
      <pre><code># Install dependencies
pnpm install

# Start local Supabase
pnpm supabase:start

# Apply migrations
pnpm supabase:reset

# Start development server
pnpm dev</code></pre>
    </section>

    <section id="environment-variables">
      <h2>Environment variables</h2>
      <p>Copy <code>apps/web/.env.local.example</code> to <code>apps/web/.env.local</code> and fill in your credentials.</p>
      <h3>Required</h3>
      <table>
        <thead><tr><th>Variable</th><th>What it is</th></tr></thead>
        <tbody>
          <tr><td><code>NEXT_PUBLIC_SUPABASE_URL</code></td><td>Your Supabase project URL</td></tr>
          <tr><td><code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code></td><td>Your Supabase anonymous (publishable) key</td></tr>
          <tr><td><code>SUPABASE_SERVICE_ROLE_KEY</code></td><td>Your Supabase service-role key — keep this secret, server-side only</td></tr>
        </tbody>
      </table>
      <h3>Optional — for device integrations</h3>
      <table>
        <thead><tr><th>Variables</th><th>For</th></tr></thead>
        <tbody>
          <tr><td><code>TERRA_API_KEY</code> + <code>TERRA_DEV_ID</code></td><td>Terra device aggregator</td></tr>
          <tr><td><code>DEXCOM_CLIENT_ID</code> + <code>DEXCOM_CLIENT_SECRET</code></td><td>Dexcom CGM</td></tr>
          <tr><td><code>WITHINGS_CLIENT_ID</code> + <code>WITHINGS_CLIENT_SECRET</code></td><td>Withings scale and blood-pressure cuff</td></tr>
          <tr><td><code>USDA_API_KEY</code></td><td>USDA FoodData Central</td></tr>
          <tr><td><code>NUTRITIONIX_APP_ID</code> + <code>NUTRITIONIX_API_KEY</code></td><td>Nutritionix food search</td></tr>
          <tr><td><code>EDAMAM_APP_ID</code> + <code>EDAMAM_APP_KEY</code></td><td>Edamam food search</td></tr>
          <tr><td><code>FATSECRET_CLIENT_ID</code> + <code>FATSECRET_CLIENT_SECRET</code></td><td>FatSecret food search</td></tr>
        </tbody>
      </table>
      <p>Only configure the integrations you actually use. See the <a href="/integrations">integrations page</a> for what each one does.</p>
    </section>

    <section>
      <h2>Project structure</h2>
      <pre><code>fitdjinn_main/
├── apps/
│   └── web/          # Next.js 15 application
├── packages/
│   ├── supabase/     # DB migrations, Edge Functions, config
│   ├── types/        # Shared TypeScript types
│   └── fitdjinn_utils/  # Shared utility functions
├── turbo.json
└── pnpm-workspace.yaml</code></pre>
      <p>The app is a pnpm workspace monorepo with Turborepo. The web app is Next.js 15 (App Router) with TypeScript, Tailwind CSS, and shadcn/ui; charts use Recharts and forms use React Hook Form with Zod.</p>
    </section>

    <section>
      <h2>Tech stack</h2>
      <ul>
        <li><strong>Frontend:</strong> Next.js 15 (App Router), TypeScript, Tailwind CSS, shadcn/ui</li>
        <li><strong>Backend:</strong> Supabase (PostgreSQL, Auth, Edge Functions, Realtime, Storage)</li>
        <li><strong>Monorepo:</strong> pnpm workspaces + Turborepo</li>
        <li><strong>Charts:</strong> Recharts</li>
        <li><strong>Forms:</strong> React Hook Form + Zod</li>
      </ul>
    </section>

    <section>
      <h2>Security</h2>
      <p>FitDjinn is actively being hardened — an independent security audit found issues, and fixes are in review. Read the <a href="/security">security page</a> for an honest account of the current state before deploying the app for real use.</p>
    </section>
  </div>
    </>
  );
}
