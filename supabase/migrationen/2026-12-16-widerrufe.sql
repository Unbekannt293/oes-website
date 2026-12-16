-- 16.12.2026: Widerrufe ueber die Website (Seite /vertrag-widerrufen, Lukas).
-- Jeder Widerruf wird gespeichert, auch wenn Bestellnummer und E-Mail zu
-- keiner Buchung passen (Tippfehler): ein Widerruf darf nicht verloren gehen.
-- Einmal im Supabase SQL-Editor ausfuehren. Kann gefahrlos mehrfach laufen.

create table if not exists widerrufe (
  id              uuid primary key default gen_random_uuid(),
  eingegangen_am  timestamptz not null default now(),
  -- Passende Buchung (Bestellnummer und E-Mail stimmen), sonst null.
  buchung_id      uuid references buchungen(id) on delete set null,
  nummer          text not null check (char_length(nummer) between 1 and 40),
  name            text not null check (char_length(name) between 2 and 120),
  email           text not null check (char_length(email) between 3 and 160),
  grund           text check (char_length(grund) <= 2000)
);

create index if not exists widerrufe_buchung on widerrufe (buchung_id);

-- Nur der Server (Secret Key) liest und schreibt, wie bei den Buchungen.
alter table widerrufe enable row level security;
