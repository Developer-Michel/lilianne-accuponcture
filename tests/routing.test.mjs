import assert from "node:assert/strict";
import { spawn } from "node:child_process";
import { once } from "node:events";
import { createServer } from "node:net";
import { setTimeout } from "node:timers/promises";
import { after, before, test } from "node:test";

let server;
let base;

before(async () => {
  const socket = createServer();
  socket.listen(0, "127.0.0.1");
  await once(socket, "listening");
  const port = socket.address().port;
  await new Promise((resolve, reject) => {
    socket.close((error) => (error ? reject(error) : resolve()));
  });

  base = `http://127.0.0.1:${port}`;
  server = spawn(process.execPath, [
    "node_modules/next/dist/bin/next",
    "start",
    "--hostname",
    "127.0.0.1",
    "--port",
    String(port),
  ], { stdio: "ignore" });

  for (let attempt = 0; attempt < 100; attempt++) {
    if (server.exitCode !== null) {
      throw new Error(`Next.js exited with code ${server.exitCode}`);
    }
    try {
      await fetch(`${base}/fr`);
      return;
    } catch {
      await setTimeout(100);
    }
  }
  throw new Error("Next.js did not become ready");
});

after(async () => {
  if (!server || server.exitCode !== null) return;
  const exited = once(server, "exit");
  server.kill();
  await exited;
});

function request(path, headers) {
  return fetch(`${base}${path}`, { headers, redirect: "manual" });
}

test("root and unprefixed pages redirect to French without depending on browser language", async () => {
  for (const headers of [{}, { "accept-language": "en-US,en;q=0.9" }]) {
    for (const [path, location] of [
      ["/", "/fr"],
      ["/privacy?source=search", "/fr/privacy?source=search"],
    ]) {
      const response = await request(path, headers);
      assert.equal(response.status, 307);
      assert.equal(new URL(response.headers.get("location"), base).pathname +
        new URL(response.headers.get("location"), base).search, location);
    }
  }
});

test("localized pages return 200 and do not redirect or add conflicting alternate headers", async () => {
  for (const locale of ["fr", "en"]) {
    const response = await request(`/${locale}`, { "accept-language": "en" });
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("location"), null);
    assert.equal(response.headers.get("link"), null);
    const html = await response.text();
    assert.ok(html.includes(`<html lang="${locale}"`));
    assert.ok(html.includes(`rel="canonical" href="https://lilianne-dorais.com/${locale}"`));
    assert.ok(html.includes('hrefLang="x-default" href="https://lilianne-dorais.com/fr"'));

    const privacy = await request(`/${locale}/privacy`);
    assert.equal(privacy.status, 200);
    assert.equal(privacy.headers.get("location"), null);

    const trailingSlash = await request(`/${locale}/`);
    assert.equal(trailingSlash.status, 308);
    assert.equal(new URL(trailingSlash.headers.get("location"), base).pathname, `/${locale}`);
  }
});

test("sitemap, robots and current public assets are not redirected", async () => {
  for (const path of ["/sitemap.xml", "/robots.txt", "/favicon.ico", "/images/lilianne-dorais-acupuncteure-valleyfield.jpg"]) {
    const response = await request(path);
    assert.equal(response.status, 200);
    assert.equal(response.headers.get("location"), null);
  }
});

test("renamed public images redirect permanently to their new URLs", async () => {
  const response = await request("/images/lilianne-portrait.jpg");
  assert.equal(response.status, 308);
  assert.equal(new URL(response.headers.get("location"), base).pathname,
    "/images/lilianne-dorais-acupuncteure-valleyfield.jpg");
});

test("Netlify functions are excluded from locale routing", async () => {
  const response = await request("/.netlify/functions/send-contact-email");
  assert.equal(response.status, 404);
  assert.equal(response.headers.get("location"), null);
});
