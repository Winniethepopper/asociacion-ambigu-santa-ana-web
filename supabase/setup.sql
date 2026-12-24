-- Ejecuta este archivo entero en Supabase: SQL Editor > New query > Run.
-- Si tu usuario administrador usa otro correo, cámbialo en la función es_admin().

create or replace function public.es_admin() returns boolean
language sql stable as $$
  select coalesce(auth.jwt() ->> 'email', '') = 'elrincondelinares@ambigu.app'
$$;

create table if not exists public.contenido (
  id int primary key check (id = 1),
  datos jsonb not null default '{}',
  version int not null default 0,
  actualizado timestamptz not null default now(),
  check (octet_length(datos::text) < 600000)
);
insert into public.contenido (id) values (1) on conflict do nothing;

create table if not exists public.historial (
  id bigserial primary key,
  creado timestamptz not null default now(),
  cambios jsonb not null,
  datos jsonb not null,
  check (octet_length(datos::text) < 600000)
);

alter table public.contenido enable row level security;
alter table public.historial enable row level security;

drop policy if exists "leer contenido" on public.contenido;
drop policy if exists "editar contenido" on public.contenido;
drop policy if exists "leer historial" on public.historial;
drop policy if exists "crear historial" on public.historial;
create policy "leer contenido" on public.contenido for select to anon, authenticated using (true);
create policy "editar contenido" on public.contenido for update to authenticated using (public.es_admin()) with check (public.es_admin());
create policy "leer historial" on public.historial for select to authenticated using (public.es_admin());
create policy "crear historial" on public.historial for insert to authenticated with check (public.es_admin());

-- Imágenes: lectura pública, escritura solo del administrador
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('web', 'web', true, 5242880, array['image/webp', 'image/jpeg', 'image/png'])
on conflict (id) do update set public = true, file_size_limit = 5242880;

drop policy if exists "subir imagenes" on storage.objects;
drop policy if exists "borrar imagenes" on storage.objects;
create policy "subir imagenes" on storage.objects for insert to authenticated with check (bucket_id = 'web' and name like 'img/%' and public.es_admin());
create policy "borrar imagenes" on storage.objects for delete to authenticated using (bucket_id = 'web' and public.es_admin());

-- Datos REALES de Google: solo los escribe la función sync-google-reviews (con la clave de servicio,
-- que nunca sale de Supabase). Nadie desde la web, ni siquiera el administrador, puede escribir aquí.
create table if not exists public.google_resenas (
  id int primary key check (id = 1),
  resumen jsonb not null default '{}',   -- {rating, reviewCount, mapsUrl}
  resenas jsonb not null default '[]',   -- [{authorName, rating, text, publishedAt, relativeTime, authorPhotoUrl, authorUrl, reviewUrl}]
  actualizado timestamptz,
  error text,
  check (octet_length(resenas::text) < 200000)
);
insert into public.google_resenas (id) values (1) on conflict do nothing;
alter table public.google_resenas enable row level security;
drop policy if exists "leer google" on public.google_resenas;
create policy "leer google" on public.google_resenas for select to anon, authenticated using (true);
-- (sin políticas de insert/update/delete: solo la clave de servicio puede escribir)
revoke insert, update, delete on public.google_resenas from anon, authenticated;
revoke update, delete on public.historial from anon, authenticated;
revoke insert, delete on public.contenido from anon, authenticated;

-- Contador de páginas vistas: solo un total por día, sin IP, cookies ni identificadores.
create table if not exists public.visitas (
  dia date primary key,
  paginas int not null default 0
);
alter table public.visitas enable row level security;
drop policy if exists "leer visitas" on public.visitas;
create policy "leer visitas" on public.visitas for select to authenticated using (public.es_admin());
revoke all on public.visitas from anon, authenticated;
grant select on public.visitas to authenticated;

-- La web solo puede sumar uno al día actual, a través de esta función
create or replace function public.registrar_visita() returns void
language sql security definer set search_path = '' as $$
  insert into public.visitas (dia, paginas) values ((now() at time zone 'Europe/Madrid')::date, 1)
  on conflict (dia) do update set paginas = public.visitas.paginas + 1
$$;
revoke all on function public.registrar_visita() from public;
grant execute on function public.registrar_visita() to anon, authenticated;
