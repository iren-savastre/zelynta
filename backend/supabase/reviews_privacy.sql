-- =====================================================================
--  Zelynta — numele real al celor cu nickname nu se mai poate citi public
--  Ruleaza in Supabase → SQL Editor, DUPA schema.sql (se poate rula de mai multe ori).
--  Publicul vede doar display_name (nickname-ul sau, in lipsa lui, numele).
-- =====================================================================
-- =====================================================================
--  Zelynta — the real name of people with a nickname is no longer publicly readable
--  Run in Supabase → SQL Editor, AFTER schema.sql (safe to run more than once).
--  The public only sees display_name (the nickname or, failing that, the name).
-- =====================================================================
begin;

alter table public.reviews add column if not exists display_name text
  generated always as (coalesce(nullif(btrim(nickname), ''), name)) stored;

-- anon pierde citirea intregii tabele si primeste inapoi doar coloanele publice
-- (status e necesar pentru filtrul status=approved). Trimiterea recenziilor nu se schimba.
-- anon loses reading the whole table and gets back only the public columns
-- (status is needed for the status=approved filter). Submitting reviews is unchanged.
revoke select on public.reviews from anon;
grant select (id, display_name, rating, title, body, locale, status, created_at)
  on public.reviews to anon;

commit;
