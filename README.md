# SanFranCleaners

Website for SanFranCleaners: house cleaning in San Francisco, the Peninsula and the East Bay. Live at https://sanfran-cleaners.com (Vercel deploys `main`).

- **Pages:** one list in `src/routes.tsx` drives the router, the static HTML and `sitemap.xml`.
- **Text:** `src/content/` has the neighborhoods, the guides list and the FAQs.
- **House prices:** `src/lib/estimate.ts`, nowhere else.
- **Drawings and foam lines:** `src/components/art/Art.tsx`. Colors and type are described at the top of `src/index.css`.
- **Leads:** `src/lib/submitLead.ts` saves to Supabase and emails the inbox. If one fails, the other still counts. Requests from a preview are marked TEST.

```
npm install
npm run dev
npm test
npm run build
```
