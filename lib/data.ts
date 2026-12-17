import 'server-only';
import {createClient} from '@supabase/supabase-js';
import {z} from 'zod';
import {aggregate,type Response} from './scoring';
import {campaign,questions,type Filters} from './catalogue';
import {demoCredentials} from './demo-store.mjs';

export function demoBackend() {
  const mode = process.env.APP_MODE ?? 'demo';
  const backend = process.env.DATA_BACKEND ?? 'fixture';
  if (mode !== 'demo' || process.env.LIVE_DEPLOYMENT_APPROVED === 'true') throw new Error('Public demo configuration required.');
  if (backend === 'supabase') demoCredentials();
  else if (backend !== 'fixture') throw new Error('Unknown demo data backend.');
  return backend;
}

const rowSchema = z.object({
  campaignId:z.literal(campaign.id),
  source:z.literal('demo'),
  department:z.string(),group:z.string(),team:z.string(),
  role:z.string(),age:z.string(),gender:z.string(),nationality:z.string(),
  answers:z.array(z.union([z.literal(1),z.literal(2),z.literal(3),z.literal(4),z.literal(5),z.null()])).length(questions.length),
});

export async function getDashboard(filters: Filters) {
  if (demoBackend() === 'fixture') {
    const {default:fixture} = await import('@/data/demo/nuclear-safety-culture-demo-data.json');
    return aggregate(fixture.responses as Response[],filters);
  }
  const {ref,url,key} = demoCredentials();
  const client = createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
  const {data,error} = await client.rpc('read_demo_responses',{project_ref:ref});
  if (error) throw new Error('Demo results are temporarily unavailable.');
  return aggregate(z.array(rowSchema).parse(data),filters);
}
