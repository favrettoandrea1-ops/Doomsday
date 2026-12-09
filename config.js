/**
 * Configurazione Supabase per "Road to Avengers: Doomsday - Quiz MCU"
 *
 * Sostituisci i segnaposto qui sotto con i valori del tuo progetto Supabase
 * (Project Settings -> API).
 *
 * Schema consigliato per la tabella "scores" su Supabase (SQL Editor):
 *
 *   create table if not exists public.scores (
 *     nickname text primary key,
 *     total_points integer not null default 0,
 *     completed_days jsonb not null default '[]'::jsonb,
 *     updated_at timestamptz not null default now()
 *   );
 *
 *   alter table public.scores enable row level security;
 *
 *   create policy "Lettura pubblica classifica"
 *     on public.scores for select using (true);
 *
 *   create policy "Inserimento punteggi pubblico"
 *     on public.scores for insert with check (true);
 *
 *   create policy "Aggiornamento punteggi pubblico"
 *     on public.scores for update using (true);
 *
 *   -- Per abilitare gli aggiornamenti in tempo reale:
 *   alter publication supabase_realtime add table public.scores;
 */

window.SUPABASE_CONFIG = {
  URL: "https://lnrhecrzfzekyztorqfe.supabase.co",
  ANON_KEY: "sb_publishable_mQPgvI5XIK7hMRW09oWOLA_QcLoxG6M"
};
