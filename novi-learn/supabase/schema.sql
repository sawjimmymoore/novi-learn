create table inquiries (
  id uuid primary key default gen_random_uuid(), created_at timestamptz not null default now(),
  name text not null, email text not null, who text not null, batch text, message text,
  source text,
  marketing boolean not null default false, status text not null default 'New inquiry'
);
alter table inquiries enable row level security; -- no public policies: server access only
create table subscribers (email text primary key, level text, created_at timestamptz not null default now());
alter table subscribers enable row level security;
