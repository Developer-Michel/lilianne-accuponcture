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

The homepages are available only at `/fr` and `/en`; there is no root page or
root layout. The `next-intl` proxy redirects `/` and unprefixed page paths to
the French URL (`/fr` by default). Language detection is disabled so the root
redirect is stable for crawlers; visitors can switch languages explicitly.
The French homepage is also the `x-default` alternate. The sitemap lists only
the localized URLs. Alternates are emitted as HTML metadata rather than proxy
headers so that `x-default` points to `/fr`, not to the redirecting root.

The localized homepages define their own absolute titles, descriptions,
keywords, authors, publisher and social sharing metadata. Both Open Graph and
Twitter use the Lilianne portrait. The business phone and email are exposed in
the homepage metadata and LocalBusiness JSON-LD; the shared values are in
`lib/links.ts`.

The main business listing is **Acupuncture Lilianne Dorais**, at
120 Rue de Grande-Île in Salaberry-de-Valleyfield. The stable Google Maps URL
for that listing is `https://www.google.com/maps?cid=5772232601086580538`;
it is linked on the primary location and in the homepage's LocalBusiness data.
The website field in Google Business Profile can point directly to
`https://lilianne-dorais.com/fr`, and the booking action to
`https://www.gorendezvous.com/fr/homepage/141889`. Confirm any difference in
regular Friday hours against special holiday hours before publishing a change.

Homepage text is visible in the initial HTML; reveal animations move content
subtly without hiding it. Secondary imagery can start at 25% opacity, while the
hero title, description and booking link start fully visible. FAQ answers are
also present in the initial HTML. The accordion
uses native disclosure elements so it can still be opened when JavaScript is
disabled.

After a production-context build with that site URL, run
`node --test tests/seo.test.mjs tests/routing.test.mjs` to check the generated
SEO metadata and routes.
