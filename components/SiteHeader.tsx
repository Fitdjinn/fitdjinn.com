"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import BrandMark from "./BrandMark";

const NAV = [
  { href: "/", label: "Home" },
  { href: "/features", label: "Features" },
  { href: "/integrations", label: "Integrations" },
  { href: "https://portal.fitdjinn.com", label: "Portal" },
  { href: "/security", label: "Security" },
  { href: "/faq", label: "FAQ" },
];

export default function SiteHeader() {
  const pathname = usePathname();
  // usePathname includes the basePath when one is set; strip it for the comparison.
  const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
  const clean = base && pathname.startsWith(base) ? pathname.slice(base.length) || "/" : pathname;

  return (
    <header className="site-header">
      <div className="nav-wrap">
        <Link className="brand" href="/">
          <BrandMark />
          FitDjinn
        </Link>
        <nav className="main-nav" aria-label="Main">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              aria-current={clean === item.href ? "page" : undefined}
            >
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
