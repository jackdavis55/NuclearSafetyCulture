import {readFile} from 'node:fs/promises';
import {createClient} from '@supabase/supabase-js';
import {demoCredentials} from '../lib/demo-store.mjs';

try {
  const {ref,url,key} = demoCredentials();
  const [operation,confirmation] = process.argv.slice(2);
  const client = createClient(url,key,{auth:{persistSession:false,autoRefreshToken:false}});
  if (operation === 'seed') {
    const [catalogue,fixture] = await Promise.all([
      readFile(new URL('../data/catalogue/v1.json',import.meta.url),'utf8'),
      readFile(new URL('../data/demo/nuclear-safety-culture-demo-data.json',import.meta.url),'utf8'),
    ]).then(values=>values.map(value=>JSON.parse(value)));
    if (!fixture.fictional || fixture.responses.length!==384) throw new Error('Fictional sample fixture required.');
    const {data,error} = await client.rpc('seed_demo',{project_ref:ref,catalogue,fixture:fixture.responses});
    if (error) throw new Error(`Demo seed failed (${error.code ?? 'request error'}).`);
    console.log(`Seeded ${data} synthetic responses.`);
  } else if (operation === 'purge') {
    if (confirmation !== `--confirm=${ref}`) throw new Error('Supply --confirm=<demo-project-ref> to delete synthetic responses.');
    const {data,error} = await client.rpc('purge_demo',{project_ref:ref});
    if (error) throw new Error(`Demo purge failed (${error.code ?? 'request error'}).`);
    console.log(`Removed ${data} synthetic responses.`);
  } else {
    throw new Error('Choose seed or purge.');
  }
} catch (error) {
  console.error(error instanceof Error ? error.message : 'Demo operation failed.');
  process.exitCode = 1;
}
