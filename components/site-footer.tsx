import { Brand } from "@/components/site-header";
import type { Copy, Locale } from "@/lib/translations";

export function SiteFooter({
  copy,
  locale,
}: {
  copy: Copy;
  locale: Locale;
}) {
  const homeHref = `/${locale}`;

  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-main">
          <div>
            <a href={homeHref} aria-label={copy.homeLabel}>
              <Brand subtitle={copy.brandSubtitle} logoAlt={copy.logoAlt} />
            </a>
            <p>{copy.footerLine}</p>
          </div>
        </div>
        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Lilianne Acupuncture.{" "}
            {copy.copyright}
          </span>
          <span>{copy.footerNote}</span>
          <a className="nav-link" href={`/${locale}/privacy`}>
            {copy.privacy}
          </a>
        </div>
      </div>
    </footer>
  );
}
