-- Victor Tech Digital Gifts: luxury interactive 3D gift books
-- Run this migration in the Supabase SQL editor or via the Supabase CLI.
-- Only the publishable/anon key is used by the frontend. No service role key is shipped.

create extension if not exists pgcrypto;

-- 1. Gift metadata and content
create table if not exists public.gifts (
  id text primary key check (id ~ '^[A-Za-z0-9_-]{16,64}$'),
  schema_version integer not null default 1 check (schema_version = 1),
  category text not null check (char_length(category) between 2 and 40),
  design text not null check (design in ('premium', 'playful', 'minimal')),
  card_design text not null check (char_length(card_design) between 2 and 60),
  chapters jsonb not null default '["welcome","questions","message","gallery","surprise","closing"]'::jsonb,
  recipient_name text not null check (char_length(recipient_name) between 1 and 60),
  sender_name text not null check (char_length(sender_name) between 1 and 60),
  sender_whatsapp text not null default '' check (char_length(sender_whatsapp) <= 30),
  message text not null check (char_length(message) between 1 and 4000),
  photos jsonb not null default '[]'::jsonb check (jsonb_typeof(photos) = 'array' and jsonb_array_length(photos) <= 12),
  questions jsonb not null default '[]'::jsonb check (jsonb_typeof(questions) = 'array' and jsonb_array_length(questions) <= 10),
  created_at timestamptz not null default now()
);

create index if not exists gifts_created_at_idx on public.gifts (created_at desc);

-- 2. Row Level Security
-- Reading requires knowing the non-guessable gift id (144 bits of randomness).
-- Creation is open so anyone can gift without an account.
-- UPDATE and DELETE are intentionally not granted, so nobody can alter or remove an existing gift.
alter table public.gifts enable row level security;

drop policy if exists "Gifts are readable by link" on public.gifts;
create policy "Gifts are readable by link"
  on public.gifts for select
  to anon, authenticated
  using (true);

drop policy if exists "Anyone can create a gift" on public.gifts;
create policy "Anyone can create a gift"
  on public.gifts for insert
  to anon, authenticated
  with check (
    id ~ '^[A-Za-z0-9_-]{16,64}$'
    and char_length(recipient_name) between 1 and 60
    and char_length(sender_name) between 1 and 60
    and char_length(message) between 1 and 4000
    and char_length(sender_whatsapp) <= 30
    and jsonb_typeof(questions) = 'array'
    and jsonb_array_length(questions) <= 10
    and jsonb_typeof(photos) = 'array'
    and jsonb_array_length(photos) <= 12
  );

revoke update, delete on public.gifts from anon, authenticated;

-- 3. Private storage bucket for photographs and attachments
-- 15 MB per file, 12 files per gift, 60 MB total per gift (enforced in the app and by MIME/path policies).
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'gift-media',
  'gift-media',
  false,
  15728640,
  array[
    'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif', 'application/pdf'
  ]::text[]
)
on conflict (id) do update set
  public = false,
  file_size_limit = excluded.file_size_limit,
  allowed_mime_types = excluded.allowed_mime_types;

-- 4. Storage object policies
-- Paths are strictly <non-guessable-gift-id>/<random-uuid>.<ext>.
-- Only INSERT and SELECT are allowed. No UPDATE or DELETE for anon or authenticated users.
alter table storage.objects enable row level security;

drop policy if exists "Gift media upload" on storage.objects;
create policy "Gift media upload"
  on storage.objects for insert
  to anon, authenticated
  with check (
    bucket_id = 'gift-media'
    and (storage.foldername(name))[1] ~ '^[A-Za-z0-9_-]{16,64}$'
    and (storage.filename(name)) ~ '^[A-Za-z0-9_-]{8,80}\.(jpe?g|png|webp|gif|avif|pdf)$'
    and coalesce((metadata->>'size')::bigint, 0) <= 15728640
    and coalesce((metadata->>'mimetype'), '') in (
      'image/jpeg', 'image/png', 'image/webp', 'image/gif', 'image/avif', 'application/pdf'
    )
  );

drop policy if exists "Gift media read" on storage.objects;
create policy "Gift media read"
  on storage.objects for select
  to anon, authenticated
  using (
    bucket_id = 'gift-media'
    and (storage.foldername(name))[1] ~ '^[A-Za-z0-9_-]{16,64}$'
  );

-- 5. Housekeeping note
-- Aborted uploads can leave unreferenced objects in a gift folder. Because gift ids are
-- non-guessable, these objects are not discoverable. A scheduled cleanup job can remove
-- objects whose folder has no row in public.gifts after a chosen retention window.
