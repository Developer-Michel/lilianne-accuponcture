import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import test from "node:test";
import nextConfig from "../next.config.mjs";
import { siteImageRedirects, siteImages } from "../lib/site-images.mjs";

const publicFile = (name) => readFileSync(`public${name}`);
const html = (locale) => readFileSync(`.next/server/app/${locale}.html`, "utf8");

function imageTags(page) {
  return [...page.matchAll(/<img\b[^>]*>/g)].map(([tag]) =>
    Object.fromEntries(
      [...tag.matchAll(/([a-z]+)="([^"]*)"/g)].map(([, name, value]) => [
        name,
        value.replaceAll("&amp;", "&"),
      ]),
    ),
  );
}

function jpegSize(buffer) {
  assert.equal(buffer.readUInt16BE(0), 0xffd8);
  let offset = 2;
  while (offset < buffer.length) {
    assert.equal(buffer[offset], 0xff);
    const marker = buffer[offset + 1];
    if ([0xc0, 0xc1, 0xc2, 0xc3].includes(marker)) {
      return [buffer.readUInt16BE(offset + 7), buffer.readUInt16BE(offset + 5)];
    }
    offset += 2 + buffer.readUInt16BE(offset + 2);
  }
  assert.fail("JPEG dimensions not found");
}

test("all renamed site images exist and old URLs redirect permanently", async () => {
  const redirects = await nextConfig.redirects();
  assert.equal(redirects.length, Object.keys(siteImageRedirects).length);
  for (const [source, destination] of Object.entries(siteImageRedirects)) {
    assert.deepEqual(redirects.find((redirect) => redirect.source === source), {
      source,
      destination,
      permanent: true,
    });
    assert.ok(publicFile(destination).length > 0, destination);
  }
  assert.equal(new Set(Object.values(siteImageRedirects)).size, redirects.length);
  assert.deepEqual(jpegSize(publicFile(siteImages.share)), [1200, 630]);
  assert.deepEqual(jpegSize(publicFile(siteImages.portrait)), [1200, 1812]);
  assert.equal(publicFile(siteImages.hero).toString("ascii", 8, 12), "WEBP");
  assert.deepEqual(
    [publicFile(siteImages.logo).readUInt32BE(16), publicFile(siteImages.logo).readUInt32BE(20)],
    [256, 256],
  );
});

for (const locale of ["en", "fr"]) {
  test(`${locale} images have localized, descriptive alt text and correct loading`, () => {
    const page = html(locale);
    const tags = imageTags(page);
    const expected = locale === "fr" ? {
      [siteImages.hero]: "Lumière douce sur des feuilles d’olivier et un vase en céramique",
      [siteImages.treatment]: "Lilianne Dorais posant des aiguilles d’acupuncture lors d’un soin du dos",
      [siteImages.portrait]: "Lilianne Dorais, acupuncteure à Valleyfield, assise près de plantes",
      [siteImages.private]: "Une acupuncteure offrant un traitement d’acupuncture privée",
      [siteImages.social]: "Une séance d’acupuncture sociale dans un espace partagé",
      [siteImages.logo]: "Logo de Lilianne Dorais, acupuncture",
    } : {
      [siteImages.hero]: "Soft sunlight on olive leaves and a ceramic vase",
      [siteImages.treatment]: "Lilianne Dorais placing acupuncture needles during a back treatment",
      [siteImages.portrait]: "Lilianne Dorais, acupuncturist in Valleyfield, seated beside plants",
      [siteImages.private]: "An acupuncturist providing a private acupuncture treatment",
      [siteImages.social]: "A social acupuncture session in a shared treatment space",
      [siteImages.logo]: "Lilianne Dorais acupuncture logo",
    };
    for (const [source, alt] of Object.entries(expected)) {
      const matches = tags.filter((tag) => decodeURIComponent(tag.src).includes(source));
      assert.equal(matches.length, source === siteImages.logo ? 2 : 1, source);
      assert.ok(matches.every((tag) => tag.alt === alt), source);
      if (source !== siteImages.hero) {
        assert.ok(matches.every((tag) => tag.loading === "lazy"), source);
      }
    }
    assert.match(page, /<link rel="preload" as="image"[^>]*acupuncture-valleyfield-ambiance\.webp/);
  });
}
