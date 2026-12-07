import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Integrations",
  description: "Every FitDjinn integration: Terra, Dexcom, FreeStyle Libre, Withings, Tidepool, USDA, Open Food Facts, Health Canada, Nutritionix, Edamam, FatSecret, and FHIR R4 export.",
};

export default function Page() {
  return (
    <>
<div className="wrap">
    <section>
      <h1>Integrations</h1>
      <p className="lede">FitDjinn connects to the devices and services you already use, so readings flow in automatically instead of depending on manual logging. Each integration is optional — enable only the ones you use.</p>
    </section>

    <section>
      <h2>Device aggregator</h2>
      <table>
        <thead><tr><th>Integration</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td><strong>Terra API</strong></td><td>One connection for many wearables — Fitbit, Garmin, Apple Health, Oura, Whoop, Samsung, Polar, and more — bringing activity, sleep, heart rate, and body data into FitDjinn.</td></tr>
        </tbody>
      </table>
    </section>

    <section id="cgm">
      <h2>CGM &amp; glucose</h2>
      <table>
        <thead><tr><th>Integration</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td><strong>Dexcom G6 / G7</strong></td><td>Syncs continuous glucose readings from your Dexcom sensor into your glucose dashboard and trends.</td></tr>
          <tr><td><strong>Abbott FreeStyle Libre 2 / 3</strong></td><td>Supports LibreLinkUp live sync, LibreView CSV import, and Terra as a bridge, so Libre readings land in FitDjinn either way you connect.</td></tr>
        </tbody>
      </table>
    </section>

    <section>
      <h2>Smart scales &amp; blood pressure</h2>
      <table>
        <thead><tr><th>Integration</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td><strong>Withings Body+</strong></td><td>Syncs weight and body composition from your Withings scale.</td></tr>
          <tr><td><strong>Withings BPM Connect</strong></td><td>Syncs blood pressure and pulse readings from your Withings cuff.</td></tr>
        </tbody>
      </table>
    </section>

    <section>
      <h2>Diabetes platform</h2>
      <table>
        <thead><tr><th>Integration</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td><strong>Tidepool</strong></td><td>Connects pump, CGM, and fingerstick (SMBG) data from the Tidepool diabetes platform.</td></tr>
        </tbody>
      </table>
    </section>

    <section>
      <h2>Nutrition &amp; food search</h2>
      <p>Food search combines several sources into one deduplicated, scored result list, with barcode lookup for packaged foods.</p>
      <table>
        <thead><tr><th>Source</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td><strong>Built-in common &amp; restaurant catalog</strong></td><td>Staples and restaurant-chain items built into FitDjinn, for quick logging without a network lookup.</td></tr>
          <tr><td><strong>USDA FoodData Central</strong></td><td>The U.S. Department of Agriculture food database, including the Survey (FNDDS) dataset and UPC/GTIN barcode search.</td></tr>
          <tr><td><strong>Open Food Facts</strong></td><td>Community food database with barcode lookup for packaged products.</td></tr>
          <tr><td><strong>Health Canada — Canadian Nutrient File (CNF)</strong></td><td>Health Canada's reference nutrient data for Canadian foods.</td></tr>
          <tr><td><strong>Nutritionix</strong></td><td>Food search and nutrition data from Nutritionix.</td></tr>
          <tr><td><strong>Edamam</strong></td><td>Food search and nutrition data from Edamam.</td></tr>
          <tr><td><strong>FatSecret</strong></td><td>Food search and nutrition data from FatSecret.</td></tr>
        </tbody>
      </table>
      <p>Only the sources you configure with credentials are used. See the <a href="/docs#environment-variables">environment variables</a> in the docs for which keys each source needs.</p>
    </section>

    <section>
      <h2>Healthcare &amp; export</h2>
      <table>
        <thead><tr><th>Integration</th><th>What it does</th></tr></thead>
        <tbody>
          <tr><td><strong>FHIR R4 export</strong></td><td>Exports your health records in FHIR R4 format, so observations and other data can move to other tools and care teams.</td></tr>
        </tbody>
      </table>
    </section>

    <section>
      <h2>Setting up an integration</h2>
      <p>Integrations are configured with credentials in your environment — see the <a href="/docs">getting-started guide</a>. Device connections are stored in your own Supabase instance, and each connection can be revoked from the devices section of the app.</p>
      <p><a href="/docs">Read the docs →</a></p>
    </section>
  </div>
    </>
  );
}
