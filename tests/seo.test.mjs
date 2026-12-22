import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const output = ".next/server/app";
const site = "https://lilianne-dorais.com";
const read = (path) => readFileSync(`${output}/${path}`, "utf8");

function meta(html, key) {
  for (const [tag] of html.matchAll(/<meta\b[^>]*>/g)) {
    const attributes = Object.fromEntries(
      [...tag.matchAll(/([a-z:]+)="([^"]*)"/g)].map(([, name, value]) => [name, value]),
    );
    if (attributes.name === key || attributes.property === key) {
      return attributes.content;
    }
  }
}

for (const locale of ["en", "fr"]) {
  test(`${locale} pages render their language and canonical URL`, () => {
    for (const [file, path] of [
      [`${locale}.html`, `/${locale}`],
      [`${locale}/privacy.html`, `/${locale}/privacy`],
    ]) {
      const html = read(file);
      assert.match(html, new RegExp(`<html lang="${locale}"`));
      assert.ok(html.includes(`<link rel="canonical" href="${site}${path}"`));
    }

    const html = read(`${locale}.html`);
    for (const alternate of ["en", "fr", "en-CA", "fr-CA"]) {
      const language = alternate.slice(0, 2);
      assert.ok(
        html.includes(
          `<link rel="alternate" hrefLang="${alternate}" href="${site}/${language}"`,
        ),
      );
    }
    assert.ok(
      html.includes(
        `<link rel="alternate" hrefLang="x-default" href="${site}/fr"`,
      ),
    );
  });

  test(`${locale} homepage publishes localized SEO and social metadata`, () => {
    const html = read(`${locale}.html`);
    const title = locale === "fr"
      ? "Acupuncture à Valleyfield | Lilianne Dorais"
      : "Acupuncture in Valleyfield | Lilianne Dorais";
    const description = meta(html, "description");
    const image = `${site}/images/lilianne-dorais-acupuncture-valleyfield-partage.jpg`;

    assert.ok(html.includes(`<title>${title}</title>`));
    assert.ok(description.includes("Salaberry-de-Valleyfield"));
    assert.ok(description.includes("Lilianne Dorais"));
    assert.ok(description.includes("450 374-8635"));
    assert.ok(description.length <= 160);
    assert.ok(meta(html, "keywords").includes("Lilianne Dorais"));
    assert.equal(meta(html, "author"), "Lilianne Dorais");
    assert.equal(meta(html, "publisher"), "Lilianne Dorais");
    assert.equal(meta(html, "telephone"), "+14503748635");
    assert.equal(meta(html, "email"), "lilianne.dorais.ac@hotmail.com");
    assert.equal(meta(html, "og:type"), "website");
    assert.equal(meta(html, "og:locale"), locale === "fr" ? "fr_CA" : "en_CA");
    assert.equal(meta(html, "og:locale:alternate"), locale === "fr" ? "en_CA" : "fr_CA");
    assert.equal(meta(html, "og:site_name"), "Acupuncture Lilianne Dorais");
    assert.equal(meta(html, "og:url"), `${site}/${locale}`);
    assert.equal(meta(html, "og:title"), title);
    assert.equal(meta(html, "og:description"), description);
    assert.equal(meta(html, "og:image"), image);
    assert.equal(meta(html, "og:image:width"), "1200");
    assert.equal(meta(html, "og:image:height"), "630");
    assert.equal(meta(html, "og:image:type"), "image/jpeg");
    assert.ok(meta(html, "og:image:alt").includes("Lilianne Dorais"));
    assert.equal(meta(html, "twitter:card"), "summary_large_image");
    assert.equal(meta(html, "twitter:title"), title);
    assert.equal(meta(html, "twitter:description"), description);
    assert.equal(meta(html, "twitter:image"), image);
    assert.ok(meta(html, "twitter:image:alt").includes("Lilianne Dorais"));
  });

  test(`${locale} homepage renders visible headings and FAQ answers without JavaScript`, () => {
    const html = read(`${locale}.html`);
    const hero = html.match(/class="hero-title"([^>]*)/);
    assert.ok(hero);
    assert.doesNotMatch(hero[1], /opacity:\s*0(?:;|$)|translateY/);
    assert.match(html, /<h1[^>]*><span>Acupuncture[^<]*<\/span><br\/><span[^>]*><em>Valleyfield/);
    assert.match(html, /class="approach-image image-wrap" style="opacity:0\.25/);
    assert.match(html, /class="practitioner-profile" style="opacity:0\.25/);

    const faq = html.slice(html.indexOf('<section id="faq"'), html.indexOf('<section id="hours-locations"'));
    assert.doesNotMatch(faq, /style="[^"]*transform:/);
    const items = [...html.matchAll(/<details\b[^>]*class="faq-item"[^>]*>/g)];
    assert.equal(items.length, locale === "fr" ? 9 : 7);
    for (const item of items) {
      assert.match(item[0], /name="faq"/);
      assert.doesNotMatch(item[0], /\bopen(?:=|[ >])/);
    }
    const panels = [...html.matchAll(/<div\b[^>]*data-slot="accordion-content"[^>]*>/g)];
    assert.equal(panels.length, items.length);
    for (const panel of panels) {
      const end = html.indexOf("</p>", panel.index);
      assert.ok(end > panel.index);
      const answer = html.slice(panel.index + panel[0].length, end).replace(/<[^>]+>/g, "");
      assert.ok(answer.trim().length > 20, "each closed panel must contain its answer in initial HTML");
    }
    assert.ok(html.includes(locale === "fr"
      ? "Portez des vêtements confortables"
      : "Acupuncture needles are very fine."));
  });

  test(`${locale} homepage describes the visible practice locations`, () => {
    const html = read(`${locale}.html`);
    const script = html.match(
      /<script type="application\/ld\+json">([^]*?)<\/script>/,
    );
    assert.ok(script, "structured data must be present in the initial HTML");
    const data = JSON.parse(script[1]);
    assert.equal(data["@context"], "https://schema.org");
    assert.equal(data["@graph"].length, 4);

    const [business, ...locations] = data["@graph"];
    assert.equal(business["@type"], "LocalBusiness");
    assert.equal(business.name, "Acupuncture Lilianne Dorais");
    assert.equal(business.alternateName, "Lilianne Dorais");
    assert.equal(business.url, `${site}/${locale}`);
    assert.equal(business.image, `${site}/images/lilianne-dorais-acupuncteure-valleyfield.jpg`);
    assert.equal(business.logo, `${site}/images/lilianne-dorais-acupuncture-logo.png`);
    assert.equal(business.telephone, "+14503748635");
    assert.equal(business.email, "lilianne.dorais.ac@hotmail.com");
    assert.equal(business.hasMap, "https://www.google.com/maps?cid=5772232601086580538");
    assert.deepEqual(business.sameAs, [business.hasMap]);
    assert.equal(business.potentialAction["@type"], "ReserveAction");
    assert.equal(business.potentialAction.target.urlTemplate, "https://www.gorendezvous.com/fr/homepage/141889");
    assert.equal(business.address.streetAddress, "120 Rue de Grande-Île");
    assert.equal(business.address.addressLocality, "Salaberry-de-Valleyfield");
    assert.equal(business.address.addressRegion, "QC");
    assert.equal(business.address.postalCode, "J6S 3M6");
    assert.equal(business.areaServed.name, "Salaberry-de-Valleyfield");
    assert.equal(business.contactPoint.telephone, business.telephone);
    assert.equal(business.contactPoint.email, business.email);
    assert.equal(html.split(`href="${business.hasMap}"`).length - 1, 1);
    assert.ok(html.includes(locale === "fr" ? "Voir la fiche Google de Lilianne" : "View Lilianne"));

    for (const location of locations) {
      assert.equal(location["@type"], "LocalBusiness");
      assert.equal(location.url, `${site}/${locale}`);
      assert.equal(location.address["@type"], "PostalAddress");
      assert.equal(location.address.addressCountry, "CA");
      assert.ok(location.hasMap.startsWith("https://www.google.com/maps?"));
      if (location["@id"].endsWith("#action-sport")) {
        assert.equal(location.telephone, "+14503730111");
      }
      const { streetAddress, addressLocality, addressRegion, postalCode } =
        location.address;
      assert.ok(
        html.includes(
          `${streetAddress}, ${addressLocality}, ${addressRegion} ${postalCode}`,
        ),
        "structured address must match the visible address",
      );
    }
  });
}

test("sitemap and robots use the canonical host", () => {
  const sitemap = read("sitemap.xml.body");
  assert.ok(read("robots.txt.body").includes(`Sitemap: ${site}/sitemap.xml`));
  assert.deepEqual(
    [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((match) => match[1]),
    [`${site}/fr`, `${site}/en`, `${site}/fr/privacy`, `${site}/en/privacy`],
  );
});

test("root has no page and detail pages stay disabled in production", () => {
  const pages = JSON.parse(readFileSync(".next/prerender-manifest.json", "utf8"));
  assert.equal(Object.hasOwn(pages.routes, "/"), false);
  assert.ok(Object.hasOwn(pages.routes, "/fr"));
  assert.ok(Object.hasOwn(pages.routes, "/en"));
  for (const path of [
    "fr/acupuncture.meta",
    "en/acupuncture.meta",
    "fr/services/acupuncture-privee.meta",
    "en/services/private-acupuncture.meta",
  ]) {
    assert.equal(JSON.parse(read(path)).status, 404);
  }
});
