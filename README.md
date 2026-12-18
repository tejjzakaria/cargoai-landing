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

Both text files have the same shape. A text that is added to one and forgotten in the other stops the build.
Each file also holds its own section addresses (`/#prijzen`, `/en#pricing`), under `sections`.

## Settings

Copy `.env.example` to `.env.local`.

- `DEMO_FORM_ENDPOINT`: the address the demo form sends to. The server sends a JSON `POST` with `name`, `company`,
  `email`, `phone`, `drivers`, `message` and `language`. Any 2xx answer counts as sent. While this is empty, visitors
  see the error message.
- `DEMO_FORM_TOKEN`: optional, sent as a bearer token.
- `NEXT_PUBLIC_*`: site address, sign-in link, contact details and legal pages. These are read at build time, so
  rebuild after changing them.

## Before going live

- Fill in the settings above. Missing contact details and the sign-in link show as "Nog invullen" in the footer.
- Replace the placeholder text on `/privacy`, `/voorwaarden`, `/en/privacy` and `/en/terms`, or point to other addresses.
