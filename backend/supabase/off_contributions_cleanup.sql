-- =====================================================================
--  Zelynta — curatenie zilnica in off_contributions
--  Ruleaza in Supabase → SQL Editor (se poate rula de mai multe ori).
--
--  Sterge DOAR evidenta anti-abuz (hash-uri de instalare/IP) mai veche de
--  30 de zile. Nu sterge niciun produs: produsele sunt in Open Food Facts,
--  nu in aceasta tabela. Limita anti-abuz foloseste doar ultimele 24 de ore.
-- =====================================================================
-- =====================================================================
--  Zelynta — daily cleanup of off_contributions
--  Run in Supabase → SQL Editor (safe to run more than once).
--
--  Deletes ONLY the anti-abuse records (install/IP hashes) older than 30 days.
--  It deletes no product: products live in Open Food Facts, not in this table.
--  The anti-abuse limit only uses the last 24 hours.
-- =====================================================================

-- pg_cron = programatorul de sarcini din Postgres (inclus si in planul gratuit)
-- pg_cron = Postgres' job scheduler (included in the free plan too)
create extension if not exists pg_cron with schema pg_catalog;
grant usage on schema cron to postgres;

-- Functia de curatenie (aceeasi ca in off-contribute.sql; o recream ca fisierul
-- sa mearga singur).
-- The cleanup function (same as in off-contribute.sql; recreated so this file
-- works on its own).
create or replace function public.cleanup_old_off_contributions()
returns void language plpgsql security definer set search_path = public as $$
begin
  delete from public.off_contributions where created_at < now() - interval '30 days';
end $$;

-- Nimeni din afara nu are voie sa o apeleze; doar programatorul.
-- Nobody outside may call it; only the scheduler.
revoke all on function public.cleanup_old_off_contributions() from public, anon, authenticated;

-- In fiecare zi la 04:00 UTC. Acelasi nume => o singura sarcina, chiar daca
-- fisierul e rulat de mai multe ori.
-- Every day at 04:00 UTC. Same name => a single job, even if the file is run
-- several times.
select cron.schedule(
  'zelynta_cleanup_off',
  '0 4 * * *',
  $$select public.cleanup_old_off_contributions()$$
);

-- Verificare: trebuie sa apara un rand „zelynta_cleanup_off".
-- Check: one row "zelynta_cleanup_off" must appear.
select jobname, schedule, command, active from cron.job where jobname = 'zelynta_cleanup_off';
