import assert from "node:assert/strict";
import { afterEach, beforeEach, mock, test } from "node:test";
import sendContactEmail from "../functions/send-contact-email.ts";

const envNames = ["RESEND_API_KEY", "RESEND_FROM_EMAIL", "CONTACT_TO_EMAIL"];
let originalEnv;

beforeEach(() => {
  originalEnv = envNames.map((name) => [name, process.env[name]]);
  process.env.RESEND_API_KEY = "test-api-key";
  delete process.env.RESEND_FROM_EMAIL;
  delete process.env.CONTACT_TO_EMAIL;
  mock.method(console, "error", () => {});
  mock.method(globalThis, "fetch", async () =>
    Response.json({ id: "test-email-id" }),
  );
});

afterEach(() => {
  mock.restoreAll();
  for (const [name, value] of originalEnv) {
    if (value === undefined) {
      delete process.env[name];
    } else {
      process.env[name] = value;
    }
  }
});

function submit(payload = {}) {
  return sendContactEmail(
    new Request("https://example.com/.netlify/functions/send-contact-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Origin: "https://example.com",
      },
      body: JSON.stringify({
        name: " Test Visitor ",
        email: " visitor@example.com ",
        message: " Please contact me. ",
        ...payload,
      }),
    }),
    {},
  );
}

test("sends to the practice inbox with the visitor as reply-to", async () => {
  const response = await submit();

  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { success: true });
  assert.equal(fetch.mock.callCount(), 1);
  const [url, options] = fetch.mock.calls[0].arguments;
  assert.equal(url, "https://api.resend.com/emails");
  assert.equal(options.method, "POST");
  assert.equal(options.headers.Authorization, "Bearer test-api-key");
  assert.deepEqual(JSON.parse(options.body), {
    from: "noreply@lilianne-dorais.com",
    to: ["lilianne.dorais.ac@hotmail.com"],
    reply_to: "visitor@example.com",
    subject: "New contact form message",
    text: "Name: Test Visitor\nEmail: visitor@example.com\n\nPlease contact me.",
  });
});

test("allows server-side sender and recipient overrides", async () => {
  process.env.RESEND_FROM_EMAIL = "sender@example.com";
  process.env.CONTACT_TO_EMAIL = "inbox@example.com";

  assert.equal((await submit()).status, 200);
  const payload = JSON.parse(fetch.mock.calls[0].arguments[1].body);
  assert.equal(payload.from, "sender@example.com");
  assert.deepEqual(payload.to, ["inbox@example.com"]);
});

test("reports missing or invalid configuration without sending", async () => {
  delete process.env.RESEND_API_KEY;
  assert.equal((await submit()).status, 500);

  process.env.RESEND_API_KEY = "test-api-key";
  process.env.CONTACT_TO_EMAIL = "";
  assert.equal((await submit()).status, 500);
  assert.equal(fetch.mock.callCount(), 0);
});

test("rejects invalid form data without sending", async () => {
  assert.equal((await submit({ email: "invalid" })).status, 400);
  assert.equal((await submit({ message: " " })).status, 400);
  assert.equal(fetch.mock.callCount(), 0);
});

test("reports Resend rejection instead of success", async () => {
  fetch.mock.mockImplementation(async () =>
    Response.json({ message: "Sender is not verified" }, { status: 403 }),
  );

  const response = await submit();
  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), {
    error: "Unable to send your message.",
  });
});

test("reports a network failure instead of success", async () => {
  fetch.mock.mockImplementation(async () => {
    throw new Error("Network unavailable");
  });

  const response = await submit();
  assert.equal(response.status, 502);
  assert.deepEqual(await response.json(), {
    error: "Unable to send your message.",
  });
});
