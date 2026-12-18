import Link from "next/link";

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div>
          <strong>FitDjinn</strong>
          <p>Your comprehensive personal health dashboard.</p>
          <p>
            FitDjinn is a tracking tool. It does not provide medical advice — talk to your
            clinician about your care.
          </p>
        </div>
        <ul className="footer-nav" aria-label="Footer">
          <li>
            <Link href="/features">Features</Link>
          </li>
          <li>
            <Link href="/integrations">Integrations</Link>
          </li>
          <li>
            <a href="https://portal.fitdjinn.com">Portal</a>
          </li>
          <li>
            <Link href="/security">Security</Link>
          </li>
          <li>
            <Link href="/faq">FAQ</Link>
          </li>
          <li>
            <a href="https://github.com/Fitdjinn">GitHub</a>
          </li>
        </ul>
      </div>
    </footer>
  );
}
