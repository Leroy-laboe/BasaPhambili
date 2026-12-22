# Connecting Supabase

The site runs without a backend. Until Supabase is configured, the forms check what people type and then say plainly that nothing was saved.

## 1. Save enquiries

1. Create a project at supabase.com. Choose a region close to your users.
2. Open the SQL editor and run `supabase/migrations/0001_enquiries.sql`, or run `supabase db push` with the CLI.
3. Set these variables in `.env.local` and in Vercel (Project settings, Environment variables):

   | Variable | Where to find it |
   | --- | --- |
   | `SUPABASE_URL` | Project settings, Data API |
   | `SUPABASE_SECRET_KEY` | Project settings, API keys, secret key |

4. Redeploy, send a test enquiry, and check that a row appears in the `enquiries` table.

The secret key bypasses all access rules. It is only read in `src/lib/supabase/admin.ts`, which cannot be imported into browser code. Never give it a `NEXT_PUBLIC_` prefix.

The table has row level security on and no policies, so visitors cannot read or write it directly. Your team reads it in the Supabase dashboard.

The site does not send email. To be told about new enquiries, add a Supabase Database Webhook on inserts into `enquiries`.

The form has a hidden trap field for simple bots, but no rate limit. Turn on Vercel's bot protection or add a CAPTCHA before you advertise the form widely.

## 2. Real verification lookups

`/verify/[id]` currently recognises one record, the demo `BPA-DEMO-0041`. Every other ID gets "We can't confirm this ID".

When you have an artisan register, replace the body of `lookupArtisan` in `src/lib/verification.ts`. The page needs no other change. Points to settle first:

- Return only what a customer needs: name, trade, area, status. Never return phone numbers, national ID numbers or evidence videos.
- Use IDs that cannot be guessed in sequence, or add a random part to the QR link. Otherwise anyone can list every artisan by counting.
- Decide how a card is suspended or expires, and show that state on the page.

## 3. Later: accounts and evidence

- **Auth:** Supabase Auth with phone sign-in suits artisans who do not use email. Add `@supabase/ssr` for sessions in the App Router.
- **Storage:** keep evidence videos in a private bucket. Let each artisan upload only to their own folder, and give assessors short-lived signed links.
