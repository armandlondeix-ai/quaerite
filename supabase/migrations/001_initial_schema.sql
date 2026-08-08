-- Profil public associé au compte Supabase Auth.
create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null,
  created_at timestamptz not null default now()
);

alter table public.profiles enable row level security;

create policy "Les utilisateurs voient leur profil"
  on public.profiles for select
  using (auth.uid() = id);

create policy "Les utilisateurs modifient leur profil"
  on public.profiles for update
  using (auth.uid() = id);

create or replace function public.create_profile_for_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.profiles (id, display_name)
  values (
    new.id,
    coalesce(nullif(new.raw_user_meta_data ->> 'display_name', ''), split_part(new.email, '@', 1))
  );
  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.create_profile_for_user();

-- Exemple de tables à activer quand l'historique sera branché.
create table if not exists public.study_sessions (
  id bigint generated always as identity primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  session_date date not null default current_date,
  score integer not null default 0 check (score >= 0),
  total integer not null default 0 check (total >= 0),
  created_at timestamptz not null default now()
);

alter table public.study_sessions enable row level security;

create policy "Les utilisateurs voient leurs sessions"
  on public.study_sessions for select
  using (auth.uid() = user_id);

create policy "Les utilisateurs créent leurs sessions"
  on public.study_sessions for insert
  with check (auth.uid() = user_id);
