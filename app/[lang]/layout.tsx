import SiteLayout from "../site-layout";

export { metadata, viewport } from "../site-layout";

export default async function LocaleLayout({
  children,
  params,
}: Readonly<{
  children: React.ReactNode;
  params: Promise<{ lang: string }>;
}>) {
  const { lang } = await params;
  return <SiteLayout lang={lang === "fr" ? "fr" : "en"}>{children}</SiteLayout>;
}
