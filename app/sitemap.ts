// app/sitemap.ts
import type { MetadataRoute } from "next";
import { detailPagesEnabled } from "@/lib/page-availability";
import { SITE_URL } from "@/lib/site-url";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${SITE_URL}/fr` },
    { url: `${SITE_URL}/en` },
    ...(detailPagesEnabled
      ? [
          { url: `${SITE_URL}/fr/acupuncture` },
          { url: `${SITE_URL}/en/acupuncture` },
        ]
      : []),
    { url: `${SITE_URL}/fr/privacy` },
    { url: `${SITE_URL}/en/privacy` },
  ];
}
