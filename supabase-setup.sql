create table if not exists public.rayon_data (
  id text primary key check (id = 'main'),
  data jsonb not null
    check (
      jsonb_typeof(data -> 'struktur') = 'array'
      and jsonb_typeof(data -> 'piket') = 'array'
      and pg_column_size(data) < 1048576
    ),
  updated_at timestamptz not null default pg_catalog.now()
);

alter table public.rayon_data enable row level security;

grant select, insert, update, delete on public.rayon_data to anon, authenticated;

drop policy if exists "Public can read rayon data" on public.rayon_data;
drop policy if exists "Public can insert rayon data" on public.rayon_data;
drop policy if exists "Public can update rayon data" on public.rayon_data;
drop policy if exists "Public can manage rayon data" on public.rayon_data;
create policy "Public can manage rayon data"
  on public.rayon_data for all to public
  using (id = 'main')
  with check (id = 'main');

create or replace function public.set_rayon_data_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = pg_catalog.now();
  return new;
end;
$$;

drop trigger if exists set_rayon_data_updated_at on public.rayon_data;
create trigger set_rayon_data_updated_at
  before update on public.rayon_data
  for each row
  execute function public.set_rayon_data_updated_at();
