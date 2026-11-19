-- Logographic Jobs: run this in Supabase > SQL editor
create extension if not exists btree_gist;

create table profiles (
  id uuid primary key references auth.users on delete cascade,
  full_name text not null default '',
  role text not null default 'crew' check (role in ('admin','crew')),
  skill text not null default 'photo' check (skill in ('photo','video','both')),
  reputation int not null default 100,
  created_at timestamptz default now()
);

create table availability (
  id bigserial primary key,
  crew_id uuid not null references profiles on delete cascade,
  starts_at timestamptz not null,
  ends_at timestamptz not null check (ends_at > starts_at)
);

create table orders (
  id bigserial primary key,
  customer_name text not null,
  customer_email text,
  customer_phone text,
  shoot_type text not null,
  needs text not null default 'photo' check (needs in ('photo','video')),
  location text,
  starts_at timestamptz not null,
  ends_at timestamptz not null,
  price numeric,
  notes text,
  status text not null default 'pending'
    check (status in ('pending','rejected','open','assigned','done','cancelled')),
  released_at timestamptz,
  assigned_to uuid references profiles,
  assigned_at timestamptz,
  created_at timestamptz default now()
);

create table declines (
  order_id bigint references orders on delete cascade,
  crew_id uuid references profiles on delete cascade,
  created_at timestamptz default now(),
  primary key (order_id, crew_id)
);

create function handle_new_user() returns trigger language plpgsql security definer set search_path=public as $$
begin insert into profiles(id, full_name) values (new.id, coalesce(new.raw_user_meta_data->>'full_name','')); return new; end $$;
create trigger on_auth_user_created after insert on auth.users for each row execute function handle_new_user();

create function is_admin() returns boolean language sql stable security definer set search_path=public as $$
  select exists(select 1 from profiles where id = auth.uid() and role='admin') $$;

create function job_count(p uuid) returns int language sql stable security definer set search_path=public as $$
  select count(*)::int from orders where assigned_to = p and status = 'assigned' $$;

-- Rules: free in calendar, no overlapping job, not declined,
-- fair turns (fewest jobs first) until 1 hour after release, then fastest wins,
-- low reputation delays visibility (1 min per lost point, max 60)
create function can_take(o bigint, p uuid) returns boolean language plpgsql stable security definer set search_path=public as $$
declare r orders; me profiles; min_jobs int;
begin
  select * into r from orders where id = o;
  select * into me from profiles where id = p;
  if r.status <> 'open' or me.role <> 'crew' then return false; end if;
  if not (me.skill = 'both' or me.skill = r.needs) then return false; end if;
  if exists(select 1 from declines where order_id=o and crew_id=p) then return false; end if;
  if not exists(select 1 from availability a where a.crew_id=p and a.starts_at<=r.starts_at and a.ends_at>=r.ends_at) then return false; end if;
  if exists(select 1 from orders x where x.assigned_to=p and x.status='assigned' and tstzrange(x.starts_at,x.ends_at) && tstzrange(r.starts_at,r.ends_at)) then return false; end if;
  if now() < r.released_at + make_interval(mins => least(60, greatest(0, 100 - me.reputation))) then return false; end if;
  if now() >= r.released_at + interval '1 hour' then return true; end if;
  select min(job_count(c.id)) into min_jobs from profiles c
   where c.role='crew' and (c.skill='both' or c.skill=r.needs)
     and not exists(select 1 from declines d where d.order_id=o and d.crew_id=c.id)
     and exists(select 1 from availability a where a.crew_id=c.id and a.starts_at<=r.starts_at and a.ends_at>=r.ends_at)
     and not exists(select 1 from orders x where x.assigned_to=c.id and x.status='assigned' and tstzrange(x.starts_at,x.ends_at) && tstzrange(r.starts_at,r.ends_at));
  return job_count(p) <= coalesce(min_jobs, 0);
end $$;

create function my_inbox() returns setof orders language sql stable security definer set search_path=public as $$
  select * from orders where status='open' and can_take(id, auth.uid()) order by starts_at $$;

create function accept_job(o bigint) returns text language plpgsql security definer set search_path=public as $$
begin
  perform 1 from orders where id=o for update;
  if not can_take(o, auth.uid()) then return 'taken'; end if;
  update orders set status='assigned', assigned_to=auth.uid(), assigned_at=now() where id=o;
  return 'ok';
end $$;

create function decline_job(o bigint) returns void language plpgsql security definer set search_path=public as $$
begin
  insert into declines(order_id, crew_id) values (o, auth.uid()) on conflict do nothing;
  if found then update profiles set reputation = greatest(0, reputation - 5) where id = auth.uid(); end if;
end $$;

create function review_order(o bigint, approve boolean) returns void language plpgsql security definer set search_path=public as $$
begin
  if not is_admin() then raise exception 'admins only'; end if;
  update orders set status = case when approve then 'open' else 'rejected' end,
                    released_at = case when approve then now() end
   where id=o and status='pending';
end $$;

alter table profiles enable row level security;
alter table availability enable row level security;
alter table orders enable row level security;
alter table declines enable row level security;
create policy "read profiles" on profiles for select to authenticated using (true);
create policy "admin edits profiles" on profiles for update to authenticated using (is_admin());
create policy "own availability" on availability for all to authenticated using (crew_id = auth.uid() or is_admin()) with check (crew_id = auth.uid());
create policy "website can send orders" on orders for insert to anon, authenticated with check (status = 'pending');
create policy "admin sees orders" on orders for select to authenticated using (is_admin() or assigned_to = auth.uid());
create policy "admin updates orders" on orders for update to authenticated using (is_admin());
create policy "own declines" on declines for select to authenticated using (crew_id = auth.uid() or is_admin());
alter publication supabase_realtime add table orders;
