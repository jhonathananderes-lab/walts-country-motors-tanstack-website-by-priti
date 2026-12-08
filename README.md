# Walt's Country Motors — TanStack Start

The production website for Walt's Country Motors (Colchester, CT), migrated from
React + Vite + React Router DOM to **TanStack Start + TanStack Router** for GHL AI
Studio compatibility. Design, content, assets, animations and routes are
unchanged — only the framework layer was converted.

Source of truth: https://github.com/jhonathananderes-lab/walts-country-motors-website-by-priti (branch `main`, read-only).

## Stack

- TanStack Start 1 + TanStack Router 1 (file-based routes, SSR)
- React 19 + TypeScript
- Vite 8 (required by current TanStack Start releases)
- Tailwind CSS 4 via `@tailwindcss/vite` (same theme tokens as the original)
- GSAP + ScrollTrigger + Lenis (original animation code, unchanged)
- lucide-react icons
- Locally hosted Manrope and Instrument Serif fonts (`public/fonts`)

## Getting started

```bash
npm install
npm run dev        # http://localhost:5174/
npm run build      # production build (SSR server + client)
npm run preview    # serve the production build on http://localhost:4174/
npm run start      # run the built server (.output/server/index.mjs)
npm run typecheck
```

## Routes (file-based, original URLs preserved)

| File | URL |
| --- | --- |
| `src/routes/index.tsx` | `/` |
| `src/routes/services/index.tsx` | `/services` |
| `src/routes/services/$slug.tsx` | `/services/:slug` (all 13 slugs, unknown slugs → 404) |
| `src/routes/about.tsx` | `/about` |
| `src/routes/gallery.tsx` | `/gallery` |
| `src/routes/areas-we-serve.tsx` | `/areas-we-serve` |
| `src/routes/contact.tsx` | `/contact` |
| `src/routes/booking.tsx` | `/booking` |
| `src/routes/used-cars-for-sale.tsx` | `/used-cars-for-sale` |
| root `notFoundComponent` | original 404 page (real HTTP 404 status) |

The shared shell (navbar, footer, motion controller, chat) lives in
`src/layouts/RootLayout.tsx`, rendered by `src/routes/__root.tsx`.

## Framework adaptations

- `Link` shim (`src/lib/next-link.tsx`) keeps the original `href` prop API on top
  of TanStack Router's `Link`; external/tel/mailto/hash links stay native.
- `usePathname` (`src/lib/next-navigation.ts`) wraps TanStack's `useLocation`.
- The original `Meta` component became `headMeta()` (`src/components/seo/Meta.ts`),
  consumed by each route's `head()` so titles, descriptions, canonical links,
  Open Graph/Twitter tags render in SSR HTML as well as on the client.
- `JsonLd` is unchanged (LocalBusiness graph in the root layout, breadcrumbs per page).
- Browser-only work (GSAP, Lenis, videos, chat) stays inside `useEffect`, so SSR
  renders without touching `window`/`document`.

## Forms and chat backend

The original Next.js route handlers (`/api/contact`, `/api/chat`) were server code
backed by Postgres, Resend and OpenAI and are not part of this frontend. The form
and chat UI keep their exact markup, validation and loading/error/success states.

Configure real endpoints in `.env` when a backend or HighLevel workflow exists:

```bash
VITE_CONTACT_ENDPOINT=https://your-backend.example/api/contact
VITE_CHAT_ENDPOINT=https://your-backend.example/api/chat
```

`VITE_CONTACT_ENDPOINT` must return `{ "ok": true, "reference": "..." }` on success.
Until configured, submissions surface the real network/HTTP error — the UI never
shows a fake success message.

## Platform notes / limitations

- Vite 8 and Tailwind 4.2 are required by the current TanStack Start release; the
  Tailwind upgrade produced no visual differences in comparison screenshots.
- TanStack Query is intentionally not used: all site data is static imports.
- Hosting must run the TanStack Start server (or its static/prerender mode); a
  plain static file host without SSR needs the platform's SPA/prerender support.
- Instagram remains a disabled icon because no verified URL exists in the data.
