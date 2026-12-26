-- SIDIMAS security rules. Run in Supabase: SQL Editor > New query > Run.
-- Result: everyone can read the content, only an admin can add, change or delete it.
-- It removes ALL older policies on the content tables and on storage.objects,
-- because one leftover permissive policy would keep the database open.

begin;

do $$
declare p record;
begin
  for p in
    select schemaname, tablename, policyname from pg_policies
    where (schemaname = 'public' and tablename in ('konten', 'konten_wisata', 'konten_kuliner', 'konten_budaya'))
       or (schemaname = 'storage' and tablename = 'objects')
  loop
    execute format('drop policy %I on %I.%I', p.policyname, p.schemaname, p.tablename);
  end loop;
end $$;

create or replace function public.is_admin() returns boolean
language sql stable
as $$ select coalesce(auth.jwt() -> 'app_metadata' ->> 'role', '') = 'admin' $$;

do $$
declare t text;
begin
  foreach t in array array['konten', 'konten_wisata', 'konten_kuliner', 'konten_budaya']
  loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy "read for everyone" on public.%I for select using (true)', t);
    execute format('create policy "admin writes" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
  end loop;
end $$;

create policy "read images" on storage.objects
  for select using (bucket_id = 'images');
create policy "admin manages images" on storage.objects
  for all to authenticated
  using (bucket_id = 'images' and public.is_admin())
  with check (bucket_id = 'images' and public.is_admin());

commit;

-- Then create the admin:
--   1. Authentication > Users > Add user (your email, a strong password, "Auto Confirm User" on).
--   2. Run this with that email, then log in again:
-- update auth.users
--   set raw_app_meta_data = raw_app_meta_data || '{"role":"admin"}'
--   where email = 'EMAIL_ANDA';
