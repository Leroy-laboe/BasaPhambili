-- Enquiries sent from the public website (partners, artisans, customers, general).
create table public.enquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  intent text not null check (intent in ('partner', 'artisan', 'find', 'contact')),
  name text not null check (char_length(name) <= 160),
  email text,
  phone text,
  message text check (char_length(message) <= 3000),
  details jsonb not null default '{}'::jsonb,
  handled_at timestamptz,
  constraint enquiries_reachable check (email is not null or phone is not null)
);

create index enquiries_created_at_idx on public.enquiries (created_at desc);

-- No policies on purpose: the browser can neither read nor write this table.
-- The website inserts through a server action that uses the secret key.
alter table public.enquiries enable row level security;
