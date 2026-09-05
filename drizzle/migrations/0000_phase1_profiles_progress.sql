-- Roles
create type public.app_role as enum ('learner', 'faculty', 'admin');

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  designation text not null default '',
  department text not null default '',
  job_role text not null default '',
  cadre text not null default '',
  station text not null default '',
  qualification text not null default '',
  experience_years int not null default 0,
  languages text[] not null default array['English']::text[],
  points int not null default 0,
  streak_days int not null default 0,
  learning_hours numeric not null default 0,
  created_at timestamptz not null default now()
);
grant select, insert, update on public.profiles to authenticated;
grant all on public.profiles to service_role;
alter table public.profiles enable row level security;
create policy "own profile select" on public.profiles for select to authenticated using (id = auth.uid());
create policy "own profile insert" on public.profiles for insert to authenticated with check (id = auth.uid());
create policy "own profile update" on public.profiles for update to authenticated using (id = auth.uid());

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  unique (user_id, role)
);
grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;
alter table public.user_roles enable row level security;
create policy "own roles select" on public.user_roles for select to authenticated using (user_id = auth.uid());

create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- Admin visibility on profiles
create policy "admins read profiles" on public.profiles for select to authenticated
  using (public.has_role(auth.uid(), 'admin'));

-- Skill levels
create table public.skill_levels (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  skill_id text not null,
  current_level int not null default 0,
  updated_at timestamptz not null default now(),
  unique (user_id, skill_id)
);
grant select, insert, update, delete on public.skill_levels to authenticated;
grant all on public.skill_levels to service_role;
alter table public.skill_levels enable row level security;
create policy "own skills" on public.skill_levels for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Enrolments
create table public.enrollments (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  course_id text not null,
  status text not null default 'enrolled',
  progress int not null default 0,
  created_at timestamptz not null default now(),
  unique (user_id, course_id)
);
grant select, insert, update, delete on public.enrollments to authenticated;
grant all on public.enrollments to service_role;
alter table public.enrollments enable row level security;
create policy "own enrollments" on public.enrollments for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Unit progress
create table public.unit_progress (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  trail_id text not null,
  module_id text not null,
  unit_id text not null,
  points int not null default 0,
  completed_at timestamptz not null default now(),
  unique (user_id, unit_id)
);
grant select, insert, update, delete on public.unit_progress to authenticated;
grant all on public.unit_progress to service_role;
alter table public.unit_progress enable row level security;
create policy "own unit progress" on public.unit_progress for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Badges
create table public.earned_badges (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  badge_id text not null,
  earned_at timestamptz not null default now(),
  unique (user_id, badge_id)
);
grant select, insert, delete on public.earned_badges to authenticated;
grant all on public.earned_badges to service_role;
alter table public.earned_badges enable row level security;
create policy "own badges" on public.earned_badges for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Quiz attempts
create table public.quiz_attempts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  source text not null default 'checkpoint',
  label text not null default '',
  score int not null default 0,
  total int not null default 0,
  taken_at timestamptz not null default now()
);
grant select, insert on public.quiz_attempts to authenticated;
grant all on public.quiz_attempts to service_role;
alter table public.quiz_attempts enable row level security;
create policy "own attempts" on public.quiz_attempts for all to authenticated
  using (user_id = auth.uid()) with check (user_id = auth.uid());

-- Auto-create profile + learner role on signup
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  insert into public.profiles (id, full_name, designation, department)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    coalesce(new.raw_user_meta_data->>'designation', ''),
    coalesce(new.raw_user_meta_data->>'department', '')
  )
  on conflict (id) do nothing;
  insert into public.user_roles (user_id, role) values (new.id, 'learner')
  on conflict do nothing;
  return new;
end;
$$;

create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();