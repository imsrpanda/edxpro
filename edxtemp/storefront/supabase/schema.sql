-- Supabase Database & Private Storage Schema for "60-Day Parent Sanity Suite"
-- Run this in Supabase Dashboard -> SQL Editor

-- 1. Products catalog (server-truth pricing in paise so client cannot tamper with price)
create table if not exists public.products (
  sku text primary key,
  title text not null,
  subtitle text not null,
  amount_paise integer not null check (amount_paise > 0),
  currency text not null default 'INR',
  files jsonb not null, -- array of { label, storage_path, lang }
  active boolean not null default true,
  created_at timestamptz not null default now()
);

-- Seed the 3 Individual Bilingual Pairs (₹199 each) + 1 Mega-Bundle (₹249)
insert into public.products (sku, title, subtitle, amount_paise, files) values
(
  'pair-brain-gains',
  'Book 1 Pair: 60 Days of Brain Gains (English + Hindi)',
  '2 Full Workbooks • 134 Printable Pages • Logic, Memory & Focus',
  19900,
  '[
    {"label": "Book 1 (English) — 60 Days of Brain Gains.pdf", "storage_path": "60-Days-of-Brain-Gains-Workbook.pdf", "lang": "EN"},
    {"label": "Book 1 (Hindi) — दिमाग़ी पावर गेम.pdf", "storage_path": "Hindi-Book1-60-Days-Brain-Gains.pdf", "lang": "HI"}
  ]'::jsonb
),
(
  'pair-big-feelings',
  'Book 2 Pair: 60 Days of Big-Feelings Taming (English + Hindi)',
  '2 Full Workbooks • 134 Printable Pages • EQ, Calm & Bedtime Peace',
  19900,
  '[
    {"label": "Book 2 (English) — 60 Days of Big-Feelings Taming.pdf", "storage_path": "60-Days-of-Big-Feelings-Taming-Workbook.pdf", "lang": "EN"},
    {"label": "Book 2 (Hindi) — 60 शांत दिन.pdf", "storage_path": "Hindi-Book2-60-Days-Big-Feelings-Taming.pdf", "lang": "HI"}
  ]'::jsonb
),
(
  'pair-little-ceo',
  'Book 3 Pair: 60 Days of Little CEO Training (English + Hindi)',
  '2 Full Workbooks • 134 Printable Pages • Money, Habits & Manners',
  19900,
  '[
    {"label": "Book 3 (English) — 60 Days of Little CEO Training.pdf", "storage_path": "60-Days-of-Little-CEO-Training-Workbook.pdf", "lang": "EN"},
    {"label": "Book 3 (Hindi) — नन्हा CEO बूटकैम्प.pdf", "storage_path": "Hindi-Book3-60-Days-Little-CEO.pdf", "lang": "HI"}
  ]'::jsonb
),
(
  'mega-bundle-all-3',
  'THE MEGA BUNDLE: All 3 Bilingual Pairs (6 Books • EN + HI)',
  'All 6 Full Workbooks • 402 Printable Pages • Save ₹348!',
  24900,
  '[
    {"label": "Book 1 (English) — 60 Days of Brain Gains.pdf", "storage_path": "60-Days-of-Brain-Gains-Workbook.pdf", "lang": "EN"},
    {"label": "Book 1 (Hindi) — दिमाग़ी पावर गेम.pdf", "storage_path": "Hindi-Book1-60-Days-Brain-Gains.pdf", "lang": "HI"},
    {"label": "Book 2 (English) — 60 Days of Big-Feelings Taming.pdf", "storage_path": "60-Days-of-Big-Feelings-Taming-Workbook.pdf", "lang": "EN"},
    {"label": "Book 2 (Hindi) — 60 शांत दिन.pdf", "storage_path": "Hindi-Book2-60-Days-Big-Feelings-Taming.pdf", "lang": "HI"},
    {"label": "Book 3 (English) — 60 Days of Little CEO Training.pdf", "storage_path": "60-Days-of-Little-CEO-Training-Workbook.pdf", "lang": "EN"},
    {"label": "Book 3 (Hindi) — नन्हा CEO बूटकैम्प.pdf", "storage_path": "Hindi-Book3-60-Days-Little-CEO.pdf", "lang": "HI"}
  ]'::jsonb
)
on conflict (sku) do update set
  title = excluded.title,
  subtitle = excluded.subtitle,
  amount_paise = excluded.amount_paise,
  files = excluded.files;

-- 2. Orders table
create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  sku text not null references public.products(sku),
  buyer_name text not null,
  buyer_email text not null,
  buyer_phone text not null,
  amount_paise integer not null,
  currency text not null default 'INR',
  razorpay_order_id text unique,
  razorpay_payment_id text unique,
  status text not null default 'pending' check (status in ('pending', 'paid', 'failed')),
  utm_source text,
  utm_campaign text,
  fbclid text,
  created_at timestamptz not null default now(),
  paid_at timestamptz
);

create index if not exists idx_orders_email on public.orders (buyer_email);
create index if not exists idx_orders_rp_order on public.orders (razorpay_order_id);

-- 3. Permissions & Row-Level Security: Lock down orders; allow public read ONLY on active products catalog
grant usage on schema public to anon, authenticated, service_role;
grant select on public.products to anon, authenticated, service_role;
grant all on public.orders to service_role;

alter table public.products enable row level security;
alter table public.orders enable row level security;

drop policy if exists "Public can view active products" on public.products;
create policy "Public can view active products"
  on public.products for select
  using (active = true);

-- Orders are written/read exclusively by Supabase Edge Functions using SERVICE_ROLE_KEY.
-- Zero public select/insert/update on orders prevents leaking buyer emails or free PDF bypass!

-- 4. Private Storage Bucket for the 6 PDF Workbooks
insert into storage.buckets (id, name, public)
values ('workbooks', 'workbooks', false)
on conflict (id) do nothing;
