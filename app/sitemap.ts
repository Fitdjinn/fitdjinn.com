import type { MetadataRoute } from "next";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/features/", "/integrations/", "/security/", "/faq/"];
  return routes.map((route) => ({
    url: `https://fitdjinn.com${route}`,
  }));
}
