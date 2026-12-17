import SiteLayout from "../site-layout";

export { metadata, viewport } from "../site-layout";

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return <SiteLayout lang="fr">{children}</SiteLayout>;
}
