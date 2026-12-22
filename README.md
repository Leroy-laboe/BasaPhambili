# BasaPhambili website

![The skill is real. The proof should be too.](src/app/opengraph-image.jpg)

BasaPhambili makes practical skills visible, verifiable and valuable, connecting Zimbabwean artisans to work and opportunity. This is its public website: the story, a working QR verification demo, artisan registration and partner enquiries.

Built with Next.js (App Router), React, TypeScript, Tailwind CSS, Framer Motion and React Leaflet. Enquiries are stored in Supabase.

## Run it

You need Node.js 20.9 or later.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open http://localhost:3000. The site works without a backend: until Supabase is connected, the forms say that nothing was saved.

| Command | What it does |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Build for production |
| `npm start` | Serve the production build |
| `npm run lint` | Check the code with ESLint |
| `npm run typecheck` | Check the types |

## Project structure

```
src/app/                  Routes, layout, global styles and the form server action
src/components/sections/  Landing page sections, header and footer
src/components/ui/        Forms, map, QR cards and motion helpers
src/components/brand/     Logo, flag and pattern artwork
src/lib/                  Copy, form rules, verification and Supabase access
supabase/migrations/      Database schema
```

## Edit it

| To change | Edit |
| --- | --- |
| Text, figures, contact details, social links, funding allocations | `src/lib/content.ts` |
| Form fields and wording | `src/lib/enquiry.ts` |
| The demo artisan and ID lookup | `src/lib/verification.ts` |
| Photographs and their credits | `src/lib/photos.ts` and `src/assets/photos/` |
| The laptop video | Put one `.mp4` or `.webm` in `public/videos/`. Its text is `film` in `src/lib/content.ts` |
| Colours and type | the `@theme` block in `src/app/globals.css` |

Figures that are not confirmed are `null` in `content.ts`. Put in a number and it appears on the page:

- `pendingMetrics` (registered artisans, verified artisans, customers) stay hidden until filled.
- `investment.uses[].allocation` shows "Allocation to be confirmed" until filled.
- `contact.email`, `contact.phone` and `socials` are left out of the footer until filled.

## Pages

- `/` the landing page
- `/join` artisan registration, a short link to share on WhatsApp or a poster
- `/verify/[id]` where a card's QR code leads
- `/credits` photo and map credits. The licences require this page, so keep it linked.

## Deploy to Vercel

1. Import the repository in Vercel. No build settings are needed.
2. Set `NEXT_PUBLIC_SITE_URL` to the final address. The QR codes encode it, so do this before printing or presenting.
3. Connect Supabase so the forms save. See [docs/SUPABASE.md](docs/SUPABASE.md).

The map loads tiles from OpenStreetMap's volunteer servers, which suits light traffic. If the site gets busy, switch the tile address in `src/components/ui/leaflet-map.tsx` to a paid provider.

## Licences

The photographs come from Wikimedia Commons under Creative Commons licences, and the province boundaries from geoBoundaries (CC BY 3.0 IGO). Each photo's author, source and licence is listed in `src/lib/photos.ts` and shown on `/credits`. The people pictured are not BasaPhambili artisans. The portrait on the sample ID card comes from the design mock-up.
