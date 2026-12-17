create schema nsc_demo;
revoke all on schema nsc_demo from public, anon, authenticated, service_role;

create table nsc_demo.project_binding (
  singleton boolean primary key default true check (singleton),
  project_ref text not null check (project_ref ~ '^[a-z0-9]{20}$')
);
create table nsc_demo.question_sets (
  version text primary key check (version = '1.0'),
  catalogue jsonb not null
);
create table nsc_demo.questions (
  version text not null references nsc_demo.question_sets,
  code text not null check (code ~ '^Q(0[1-9]|[12][0-9]|3[0-6])$'),
  ordinal integer not null check (ordinal between 1 and 36),
  primary key (version, code),
  unique (version, ordinal)
);
create table nsc_demo.campaigns (
  id uuid primary key,
  slug text unique not null check (slug = 'demo-2026'),
  version text not null references nsc_demo.question_sets,
  source text not null check (source = 'demo'),
  unique (id, version)
);
create table nsc_demo.responses (
  id uuid primary key,
  campaign_id uuid not null,
  version text not null,
  source text not null check (source = 'demo'),
  department text not null, "group" text not null, team text not null,
  role text not null, age text not null, gender text not null, nationality text not null,
  foreign key (campaign_id, version) references nsc_demo.campaigns(id,version) on delete cascade,
  unique (id, version)
);
create table nsc_demo.answers (
  response_id uuid not null,
  version text not null,
  question_code text not null,
  rating smallint check (rating between 1 and 5),
  primary key (response_id,question_code),
  foreign key (response_id,version) references nsc_demo.responses(id,version) on delete cascade,
  foreign key (version,question_code) references nsc_demo.questions(version,code)
);
create index responses_campaign_idx on nsc_demo.responses(campaign_id);

alter table nsc_demo.project_binding enable row level security;
alter table nsc_demo.question_sets enable row level security;
alter table nsc_demo.questions enable row level security;
alter table nsc_demo.campaigns enable row level security;
alter table nsc_demo.responses enable row level security;
alter table nsc_demo.answers enable row level security;
revoke all on all tables in schema nsc_demo from public, anon, authenticated, service_role;

create function nsc_demo.assert_project(project_ref text) returns void
language plpgsql security invoker set search_path = '' as $$
begin
  if not exists (select 1 from nsc_demo.project_binding b where b.project_ref = $1) then
    raise exception 'Dedicated demo project binding is missing or invalid';
  end if;
end;
$$;
revoke all on function nsc_demo.assert_project(text) from public, anon, authenticated, service_role;
