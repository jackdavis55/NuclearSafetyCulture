import 'server-only';
import {getDashboard} from './data';
import {parseFilters} from './validation';

export type SearchParams = Promise<Record<string,string|string[]|undefined>>;
export async function loadResults(searchParams: SearchParams) {
  const filters = parseFilters(await searchParams);
  if (!filters) return {error:'This filter combination is unavailable.'} as const;
  try {
    return {data:await getDashboard(filters),filters};
  } catch {
    return {error:'Data temporarily unavailable. Refresh the page to try again.'} as const;
  }
}
