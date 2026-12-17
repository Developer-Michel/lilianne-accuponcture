# Contact email function

The contact form submits to `/.netlify/functions/send-contact-email`. The
`netlify.toml` configuration builds the Next.js site and deploys the function
from `netlify/functions/`.

The function sends through Resend from `noreply@lilianne-dorais.com` to
`lilianne.dorais.ac@hotmail.com`. The visitor's email is used as the reply-to
address.

In Netlify's environment settings, add `RESEND_API_KEY` with **Functions** scope
for production and any deploy previews where email should work, then redeploy.
Verify `lilianne-dorais.com` in Resend before sending. Optionally set
`RESEND_FROM_EMAIL` and `CONTACT_TO_EMAIL` in the same scope to override the
default addresses.

For local development, copy `.env.example` to `.env.local`, enter the API key
there, and run the site through the Netlify CLI (`netlify dev`) so the function
is available. `pnpm dev` alone does not run Netlify Functions.

Never commit `.env.local` or put the API key in source code. `.gitignore`
ignores `.env*` files while allowing the key-free `.env.example` template.

Run the function tests without sending real email (Node.js 22.6 or newer):

```sh
node --experimental-strip-types --test netlify/tests/send-contact-email.test.mjs
```

The acupuncture and service-detail pages are unavailable in Netlify's
`production` build context. Their links remain visible in local development and
deploy previews. To test the production behavior locally, set `CONTEXT` to
`production` before building the site.

## Search metadata

Set `NEXT_PUBLIC_SITE_URL` to `https://lilianne-dorais.com` in the Netlify
production build environment. The production default is the same address, and
the `www.lilianne-dorais.com` hostname is normalized to the non-`www` host.
Use the deploy's own origin in non-production environments when needed.

After a production-context build with that site URL, run
`node --test tests/seo.test.mjs` to check the generated SEO metadata and routes.
