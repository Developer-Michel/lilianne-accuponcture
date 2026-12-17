const siteUrl = new URL(
  process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.CONTEXT === "production"
      ? "https://lilianne-dorais.com"
      : "http://localhost:3000"),
);

if (siteUrl.hostname === "www.lilianne-dorais.com") {
  siteUrl.hostname = "lilianne-dorais.com";
}

export const SITE_URL = siteUrl.origin;
