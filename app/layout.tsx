import type { Metadata } from "next";
import "./globals.css";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";

export const metadata: Metadata = {
  title: {
    default: "FitDjinn",
    template: "%s | FitDjinn",
  },
  description:
    "FitDjinn is a comprehensive personal health dashboard — track diet, exercise, vitals, medications, glucose, A1C, insulin, and supplements, with seamless sync from your devices.",
  keywords: ["health tracking", "glucose", "diabetes", "fitness", "nutrition", "blood pressure"],
  authors: [{ name: "FitDjinn Team" }],
  creator: "FitDjinn",
  metadataBase: new URL("https://fitdjinn.com"),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://fitdjinn.com",
    title: "FitDjinn",
    description: "Your comprehensive personal health dashboard",
    siteName: "FitDjinn",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export const viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#0d9488" },
    { media: "(prefers-color-scheme: dark)", color: "#14b8a6" },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-background font-sans antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
