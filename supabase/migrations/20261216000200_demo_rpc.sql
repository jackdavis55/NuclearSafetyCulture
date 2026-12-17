create function public.read_demo_responses(project_ref text) returns jsonb
language plpgsql stable security definer set search_path = '' as $$
begin
  perform nsc_demo.assert_project(project_ref);
  return coalesce((
    select jsonb_agg(jsonb_build_object(
      'campaignId',c.slug,'source',r.source,
      'department',r.department,'group',r."group",'team',r.team,
      'role',r.role,'age',r.age,'gender',r.gender,'nationality',r.nationality,
      'answers',(select jsonb_agg(a.rating order by q.ordinal)
        from nsc_demo.answers a
        join nsc_demo.questions q on q.version = a.version and q.code = a.question_code
        where a.response_id = r.id)
    ) order by r.id)
    from nsc_demo.responses r
    join nsc_demo.campaigns c on c.id = r.campaign_id and c.version = r.version
    where c.slug = 'demo-2026' and c.source = 'demo' and r.source = 'demo'
  ),'[]'::jsonb);
end;
$$;

create function public.seed_demo(project_ref text, catalogue jsonb, fixture jsonb) returns integer
language plpgsql security definer set search_path = '' as $$
declare
  campaign_uuid constant uuid := '48190400-2026-4000-8000-000000000001';
  inserted integer;
begin
  perform nsc_demo.assert_project(project_ref);
  perform pg_advisory_xact_lock(481904);
  if catalogue->'fictional' is distinct from 'true'::jsonb
      or catalogue#>>'{campaign,id}' is distinct from 'demo-2026'
      or catalogue#>>'{campaign,questionSetVersion}' is distinct from '1.0'
      or jsonb_array_length(catalogue->'questions') is distinct from 36
      or jsonb_array_length(fixture) is distinct from 384 then
    raise exception 'Invalid synthetic fixture';
  end if;

  insert into nsc_demo.question_sets(version,catalogue) values ('1.0',catalogue)
    on conflict (version) do nothing;
  if not exists (select 1 from nsc_demo.question_sets s where s.version='1.0' and s.catalogue=$2) then
    raise exception 'Questionnaire version 1.0 is frozen';
  end if;
  insert into nsc_demo.questions(version,code,ordinal)
    select '1.0',q.item->>'id',q.ordinal
    from jsonb_array_elements(catalogue->'questions') with ordinality q(item,ordinal)
    on conflict (version,code) do nothing;

  if exists (select 1 from jsonb_array_elements(fixture) r(item)
    where r.item->>'source' is distinct from 'demo'
       or r.item->>'campaignId' is distinct from 'demo-2026'
       or coalesce(r.item->>'id','') !~ '^DEMO-[0-9]{4}$'
       or jsonb_array_length(r.item->'answers') is distinct from 36
       or exists (select 1 from jsonb_array_elements(r.item->'answers') a(rating)
         where a.rating not in ('null'::jsonb,'1'::jsonb,'2'::jsonb,'3'::jsonb,'4'::jsonb,'5'::jsonb))) then
    raise exception 'Invalid synthetic response rows';
  end if;

  delete from nsc_demo.campaigns where id=campaign_uuid and slug='demo-2026' and source='demo';
  insert into nsc_demo.campaigns values (campaign_uuid,'demo-2026','1.0','demo');

  insert into nsc_demo.responses(id,campaign_id,version,source,department,"group",team,role,age,gender,nationality)
    select md5('nsc:demo-2026:' || (r.item->>'id'))::uuid,campaign_uuid,'1.0','demo',
      r.item->>'department',r.item->>'group',r.item->>'team',r.item->>'role',r.item->>'age',r.item->>'gender',r.item->>'nationality'
    from jsonb_array_elements(fixture) r(item);
  get diagnostics inserted = row_count;

  insert into nsc_demo.answers(response_id,version,question_code,rating)
    select md5('nsc:demo-2026:' || (r.item->>'id'))::uuid,'1.0',q.code,(a.rating #>> '{}')::smallint
    from jsonb_array_elements(fixture) r(item)
    cross join lateral jsonb_array_elements(r.item->'answers') with ordinality a(rating,ordinal)
    join nsc_demo.questions q on q.version='1.0' and q.ordinal=a.ordinal;
  return inserted;
end;
$$;

create function public.purge_demo(project_ref text) returns integer
language plpgsql security definer set search_path = '' as $$
declare removed integer;
begin
  perform nsc_demo.assert_project(project_ref);
  perform pg_advisory_xact_lock(481904);
  select count(*) into removed from nsc_demo.responses r
    join nsc_demo.campaigns c on c.id=r.campaign_id
    where c.slug='demo-2026' and c.source='demo' and r.source='demo';
  delete from nsc_demo.campaigns where slug='demo-2026' and source='demo';
  return removed;
end;
$$;

revoke all on function public.read_demo_responses(text) from public, anon, authenticated, service_role;
revoke all on function public.seed_demo(text,jsonb,jsonb) from public, anon, authenticated, service_role;
revoke all on function public.purge_demo(text) from public, anon, authenticated, service_role;
grant execute on function public.read_demo_responses(text), public.seed_demo(text,jsonb,jsonb), public.purge_demo(text) to service_role;
