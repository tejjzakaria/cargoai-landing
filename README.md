# CargoAI landing page

Landing page in Dutch (`/`) and English (`/en`) for CargoAI. Next.js (App Router), React, TypeScript and Tailwind CSS 4.

```bash
npm install
npm run dev
```

## Where things are

| What | Where |
|---|---|
| All text, including the drawn examples and the descriptions of the screenshots | `src/content/nl.ts` and `src/content/en.ts` |
| Addresses of every page in both languages | `src/config/pages.ts` |
| The pages themselves | `src/app/(nl)/`, `src/app/(en)/en/` |
| Links and contact details (from environment variables) | `src/config/site.ts` |
| Page sections, in page order | `src/components/home-page.tsx`, `src/components/sections/` |
| Screenshots of CargoAI (cropped, demo data only) | `src/assets/screens/`, shown with `src/components/screens/shots.tsx` |
| Drawn examples: the fine letter and the pay calculation | `src/components/screens/documents.tsx` |
| Colours, type and motion | `src/app/globals.css` |
| The animated light (curtain and horizon) | `src/components/light.tsx` |
| Supplied logo files | `public/brand/`, `src/app/icon.svg`, `src/app/apple-icon.png` |
| Carrier logos (white versions for the dark page) | `public/carriers/`, shown by `src/components/sections/carriers.tsx` |

Both text files have the same shape. A text that is added to one and forgotten in the other stops the build.
Each file also holds its own section addresses (`/#prijzen`, `/en#pricing`), under `sections`.

## Settings

Copy `.env.example` to `.env.local`.

- `RESEND_API_KEY`: sends each demo request as an email through [Resend](https://resend.com), to `DEMO_FORM_TO`
  (default `hello@opscargo.ai`) from `DEMO_FORM_FROM` (default `website@opscargo.ai`). Verify the domain opscargo.ai
  at Resend first. Replying to the email answers the visitor.
- `DEMO_FORM_ENDPOINT`: optional, also or instead sends the request as JSON to an address of your own (Zapier, Make,
  n8n). Fields: `name`, `company`, `email`, `phone`, `drivers`, `message` and `language`. Any 2xx answer counts as sent.
  `DEMO_FORM_TOKEN` is sent along as a bearer token. With neither setting, visitors see the error message.
- `NEXT_PUBLIC_*`: site address, sign-in link, contact details and legal pages. The real values are the defaults, so
  these are only needed to change them. They are read at build time, so rebuild after changing them.
- Prices of the plans: `src/config/prices.ts`. What is in each plan: `pricing.plans` in the content files. The terms name
  the 15-driver minimum, the 14-day trial and the yearly discount too.
- opscargo.nl and the www addresses forward to opscargo.ai (`next.config.ts`). Point all domains at the same hosting.

## Before going live

- Set `RESEND_API_KEY` at the hosting, and verify opscargo.ai at Resend.
- Have a lawyer check the draft privacy statement and terms in `src/content/legal/`, fill in the company name, address
  and KvK number in `src/config/company.ts`, and set `legalTextsChecked` there to `true`. That removes the "draft"
  notice and lets search engines list the pages.
