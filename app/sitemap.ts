// app/sitemap.ts
import type { MetadataRoute } from "next";
import { detailPagesEnabled } from "@/lib/page-availability";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: `${siteUrl}/fr` },
    { url: `${siteUrl}/en` },
    ...(detailPagesEnabled
      ? [
          { url: `${siteUrl}/fr/acupuncture` },
          { url: `${siteUrl}/en/acupuncture` },
        ]
      : []),
    { url: `${siteUrl}/fr/privacy` },
    { url: `${siteUrl}/en/privacy` },
  ];
}
