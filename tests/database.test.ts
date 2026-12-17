import {afterAll,beforeAll,expect,it} from 'vitest';
import {readFile} from 'node:fs/promises';
import {PGlite} from '@electric-sql/pglite';
import {demoCredentials} from '@/lib/demo-store.mjs';
import {aggregate,type Response} from '@/lib/scoring';
import catalogue from '../data/catalogue/v1.json';
import fixture from '../data/demo/nuclear-safety-culture-demo-data.json';

const ref='abcdefghijklmnopqrst';
const db = new PGlite();
beforeAll(async()=>{
  await db.exec('create role anon; create role authenticated; create role service_role;');
  for (const file of ['20261216000100_demo_schema.sql','20261216000200_demo_rpc.sql']) {
    await db.exec(await readFile(new URL('../supabase/migrations/'+file,import.meta.url),'utf8'));
  }
},15000);
afterAll(()=>db.close());
it('requires explicit safe demo credentials',()=>{
  const env = {APP_MODE:'demo',DATA_BACKEND:'supabase',SUPABASE_URL:`https://${ref}.supabase.co`,DEMO_SUPABASE_PROJECT_REF:ref,SUPABASE_SECRET_KEY:'example'};
  expect(demoCredentials(env).ref).toBe(ref);
  expect(()=>demoCredentials({...env,APP_MODE:'live'})).toThrow();
  expect(()=>demoCredentials({...env,SUPABASE_URL:'https://other.supabase.co'})).toThrow();
});
it('guards raw data and atomically seeds, reads, purges and reseeds the fixture',async()=>{
  await expect(db.query('select public.read_demo_responses($1)',[ref])).rejects.toThrow(/binding/);
  await db.query('insert into nsc_demo.project_binding(project_ref) values ($1)',[ref]);
  for (const role of ['anon','authenticated']) {
    await db.exec('set role '+role);
    await expect(db.query('select * from nsc_demo.responses')).rejects.toThrow(/permission denied/);
    await expect(db.query('select public.read_demo_responses($1)',[ref])).rejects.toThrow(/permission denied/);
    await expect(db.query('select public.seed_demo($1,$2,$3)',[ref,{},[]])).rejects.toThrow(/permission denied/);
    await expect(db.query('select public.purge_demo($1)',[ref])).rejects.toThrow(/permission denied/);
  }
  await db.exec('set role service_role');
  await expect(db.query('select * from nsc_demo.responses')).rejects.toThrow(/permission denied/);
  const seed = ()=>db.query('select public.seed_demo($1,$2,$3) as count',[ref,catalogue,fixture.responses]);
  expect((await seed()).rows).toEqual([{count:384}]);
  expect((await seed()).rows).toEqual([{count:384}]);
  const invalid = fixture.responses.map((row,index)=>index===1?{...row,id:fixture.responses[0].id}:row);
  await expect(db.query('select public.seed_demo($1,$2,$3)',[ref,catalogue,invalid])).rejects.toThrow(/duplicate key/);
  const read = async ()=>(await db.query<{responses:Response[]}>('select public.read_demo_responses($1) as responses',[ref])).rows[0].responses;
  expect(aggregate(await read(),{department:'Operations'})).toEqual(aggregate(fixture.responses as Response[],{department:'Operations'}));
  await expect(db.query('select public.purge_demo($1)',['wrong'])).rejects.toThrow(/binding/);
  expect((await db.query('select public.purge_demo($1) as count',[ref])).rows).toEqual([{count:384}]);
  expect(await read()).toEqual([]);
  expect(aggregate(await read(),{}).status).toBe('empty');
  expect((await seed()).rows).toEqual([{count:384}]);
});
