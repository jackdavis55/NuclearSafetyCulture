import {getDashboard} from '@/lib/data';
import {parseFilters} from '@/lib/validation';
export async function GET(request: Request) {
  const query = new URL(request.url).searchParams;
  const filters = parseFilters(Object.fromEntries([...query.keys()].map(key=>[key,query.getAll(key).length === 1 ? query.get(key)! : query.getAll(key)])));
  if (!filters) return Response.json({error:'Invalid campaign or cohort filters'},{status:400});
  try {
    return Response.json(await getDashboard(filters),{headers:{'Cache-Control':'no-store'}});
  } catch {
    return Response.json({error:'Demo results temporarily unavailable'},{status:503});
  }
}
