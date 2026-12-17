import catalogue from '@/data/catalogue/v1.json';

export const {campaign, domains, questions, taxonomy, demographics, scale} = catalogue;
export const fields = ['department','group','team','role','age','gender','nationality'] as const;
export type Field = typeof fields[number];
export type Filters = Partial<Record<Field,string>>;
export type Rating = 1 | 2 | 3 | 4 | 5 | null;
export const labels: Record<Field,string> = {
  department:'Department', group:'Group', team:'Team', role:'Role',
  age:'Age band', gender:'Gender', nationality:'Nationality',
};
export const allLabels: Record<Field,string> = {
  department:'All departments', group:'All groups', team:'All teams', role:'All roles',
  age:'All ages', gender:'All genders', nationality:'All nationalities',
};
const hierarchy: Record<string,Record<string,string[]>> = taxonomy;
export function options(field: Field, filters: Filters): string[] {
  const groups = Object.hasOwn(hierarchy, filters.department ?? '') ? hierarchy[filters.department!] : undefined;
  if (field === 'department') return Object.keys(taxonomy);
  if (field === 'group') return Object.keys(groups ?? {});
  if (field === 'team') return groups && Object.hasOwn(groups,filters.group ?? '') ? groups[filters.group!] : [];
  return demographics[field];
}
export function changeFilter(filters: Filters, field: Field, value: string): Filters {
  const next = {...filters};
  if (value) next[field] = value;
  else delete next[field];
  if (field === 'department') delete next.group;
  if (field === 'department' || field === 'group') delete next.team;
  return next;
}
export function filterQuery(filters: Filters) {
  const query = new URLSearchParams();
  for (const field of fields) if (filters[field]) query.set(field,filters[field]);
  return query.size ? '?' + query.toString() : '';
}
