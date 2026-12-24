-- Stores only a keyed phone digest for one-time deduplication. No raw phone,
-- gift identifier, gift answer, or message content is stored.
create table if not exists public.recipient_thankyou_guard (
  phone_digest text primary key check (phone_digest ~ '^[a-f0-9]{64}$'),
  created_at timestamptz not null default now(),
  expires_at timestamptz not null
);

alter table public.recipient_thankyou_guard enable row level security;
revoke all on public.recipient_thankyou_guard from anon, authenticated;
revoke all on public.recipient_thankyou_guard from public;
grant all on public.recipient_thankyou_guard to service_role;

create index if not exists recipient_thankyou_guard_expiry_idx
  on public.recipient_thankyou_guard (expires_at);

-- Supabase Cron removes expired digests daily; the Edge Function also removes
-- expired records before each insert as a fallback if the schedule is delayed.
create extension if not exists pg_cron with schema pg_catalog;

comment on table public.recipient_thankyou_guard is
  'HMAC phone digests used only to prevent repeat one-time thank-you sends; expire after 30 days and are purged daily.';

create table if not exists public.recipient_thankyou_rate (
  source_digest text primary key check (source_digest ~ '^[a-f0-9]{64}$'),
  window_started_at timestamptz not null,
  expires_at timestamptz not null,
  request_count integer not null check (request_count between 1 and 6)
);
alter table public.recipient_thankyou_rate enable row level security;
revoke all on public.recipient_thankyou_rate from anon, authenticated;
revoke all on public.recipient_thankyou_rate from public;
grant all on public.recipient_thankyou_rate to service_role;
create index if not exists recipient_thankyou_rate_expiry_idx
  on public.recipient_thankyou_rate (expires_at);

create or replace function public.consume_recipient_thankyou_rate(p_source_digest text)
returns boolean
language plpgsql
security definer
set search_path = pg_catalog, public
as $$
declare
  v_count integer;
begin
  if p_source_digest !~ '^[a-f0-9]{64}$' then
    return false;
  end if;
  insert into public.recipient_thankyou_rate(source_digest, window_started_at, expires_at, request_count)
  values (p_source_digest, now(), now() + interval '1 hour', 1)
  on conflict (source_digest) do update set
    window_started_at = case
      when public.recipient_thankyou_rate.window_started_at <= now() - interval '1 hour' then now()
      else public.recipient_thankyou_rate.window_started_at
    end,
    expires_at = case
      when public.recipient_thankyou_rate.window_started_at <= now() - interval '1 hour' then now() + interval '1 hour'
      else public.recipient_thankyou_rate.expires_at
    end,
    request_count = case
      when public.recipient_thankyou_rate.window_started_at <= now() - interval '1 hour' then 1
      else least(public.recipient_thankyou_rate.request_count + 1, 6)
    end
  returning request_count into v_count;
  return v_count <= 5;
end;
$$;
revoke all on function public.consume_recipient_thankyou_rate(text) from public, anon, authenticated;
grant execute on function public.consume_recipient_thankyou_rate(text) to service_role;

select cron.unschedule(jobid)
  from cron.job
  where jobname = 'purge-recipient-thankyou-guard';
select cron.schedule(
  'purge-recipient-thankyou-guard',
  '17 3 * * *',
  $$delete from public.recipient_thankyou_guard where expires_at < now();$$
);
select cron.unschedule(jobid)
  from cron.job
  where jobname = 'purge-recipient-thankyou-rate';
select cron.schedule(
  'purge-recipient-thankyou-rate',
  '22 3 * * *',
  $$delete from public.recipient_thankyou_rate where expires_at < now();$$
);

comment on table public.recipient_thankyou_rate is
  'Hourly anonymous request counters keyed by a keyed source digest; purged daily.';
