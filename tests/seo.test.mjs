import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";

const output = ".next/server/app";
const site = "https://lilianne-dorais.com";
const read = (path) => readFileSync(`${output}/${path}`, "utf8");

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
    for (const alternate of ["en", "fr"]) {
      assert.ok(
        html.includes(
          `<link rel="alternate" hrefLang="${alternate}" href="${site}/${alternate}"`,
        ),
      );
    }
  });

  test(`${locale} homepage describes the visible practice locations`, () => {
    const html = read(`${locale}.html`);
    const script = html.match(
      /<script type="application\/ld\+json">([^]*?)<\/script>/,
    );
    assert.ok(script, "structured data must be present in the initial HTML");
    const data = JSON.parse(script[1]);
    assert.equal(data["@context"], "https://schema.org");
    assert.equal(data["@graph"].length, 3);

    for (const location of data["@graph"]) {
      assert.equal(location["@type"], "LocalBusiness");
      assert.equal(location.url, `${site}/${locale}`);
      assert.equal(location.address["@type"], "PostalAddress");
      assert.equal(location.address.addressCountry, "CA");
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

test("root redirects to French and detail pages stay disabled in production", () => {
  const root = JSON.parse(read("index.meta"));
  assert.equal(root.status, 307);
  assert.equal(root.headers.location, "/fr");
  for (const path of [
    "fr/acupuncture.meta",
    "en/acupuncture.meta",
    "fr/services/acupuncture-privee.meta",
    "en/services/private-acupuncture.meta",
  ]) {
    assert.equal(JSON.parse(read(path)).status, 404);
  }
});
