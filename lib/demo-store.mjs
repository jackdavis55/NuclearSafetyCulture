export function demoCredentials(env = process.env) {
  if (env.APP_MODE !== 'demo' || env.DATA_BACKEND !== 'supabase' || env.LIVE_DEPLOYMENT_APPROVED === 'true') {
    throw new Error('An isolated demo Supabase configuration is required.');
  }
  const ref = env.DEMO_SUPABASE_PROJECT_REF;
  if (!ref || !/^[a-z0-9]{20}$/.test(ref) || env.SUPABASE_URL !== `https://${ref}.supabase.co` || !env.SUPABASE_SECRET_KEY) {
    throw new Error('Demo project URL, project reference and server key are required.');
  }
  return {ref,url:env.SUPABASE_URL,key:env.SUPABASE_SECRET_KEY};
}
