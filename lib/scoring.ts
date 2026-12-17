import {campaign, domains, fields, options, questions, type Filters, type Rating} from './catalogue';

export type Response = Record<typeof fields[number],string> & {answers:Rating[]};
export type Withheld = {status:'withheld'; reason:'privacy_or_insufficient_data'};
export type Score = {status:'reported'; nValid:number; nRespondents:number; nNA:number; naShare:number; favourable:number; neutral:number; unfavourable:number; mean:number};
const withheld: Withheld = {status:'withheld',reason:'privacy_or_insufficient_data'};
export type Metric = Score | Withheld;
export type Category = 'strength' | 'concern' | 'afi' | 'monitor';
export const categoryLabels: Record<Category,string> = {strength:'Strength',concern:'Concern',afi:'Candidate AFI',monitor:'Monitor'};

export function score(rows: Response[], indices: number[], minimum = campaign.minCohort): Metric {
  if (rows.length < minimum) return withheld;
  const counts = [0,0,0,0,0,0];
  let nRespondents = 0;
  for (const {answers} of rows) {
    let contributed = false;
    for (const index of indices) {
      const rating = answers[index];
      if (rating === null) counts[0]++;
      else if (Number.isInteger(rating) && rating >= 1 && rating <= 5) {
        counts[rating]++;
        contributed = true;
      }
    }
    if (contributed) nRespondents++;
  }
  const [nNA,one,two,three,four,five] = counts;
  const nValid = one + two + three + four + five;
  if (!nValid || nRespondents < minimum) return withheld;
  return {status:'reported',nValid,nRespondents,nNA,naShare:100*nNA/(nNA+nValid),
    favourable:100*(four+five)/nValid,neutral:100*three/nValid,unfavourable:100*(one+two)/nValid,
    mean:(one+2*two+3*three+4*four+5*five)/nValid};
}

export function classify({favourable,unfavourable}: Pick<Score,'favourable'|'unfavourable'>): Exclude<Category,'monitor'> {
  if (favourable < 55 || unfavourable >= 25) return 'concern';
  if (favourable >= 75 && unfavourable <= 15) return 'strength';
  return 'afi';
}
const indices = questions.map((_, index) => index);
export function aggregate(responses: Response[], filters: Filters) {
  const cohort = responses.filter(row => fields.every(field => !filters[field] || filters[field] === row[field]));
  const filtered = Object.keys(filters).length > 0;
  const itemScores = questions.map((question,index) => ({...question,metric:score(cohort,[index])}));
  const domainScores = domains.map(domain => {
    const items = itemScores.filter(item => item.domain === domain.id);
    const metric = items.every(item => item.metric.status === 'reported') ?
      score(cohort,indices.filter(index => questions[index].domain === domain.id)) : withheld;
    return {...domain,metric,category:metric.status === 'reported' ?
      metric.naShare > 30 ? 'monitor' as const : classify(metric) : null};
  });
  const overall = itemScores.every(item => item.metric.status === 'reported') ? score(cohort,indices) : withheld;
  const status = cohort.length === 0 ? 'empty' : cohort.length < campaign.minCohort ? 'withheld' :
    overall.status === 'withheld' ? 'insufficient' : 'ready';
  const reportable = cohort.length >= campaign.minCohort;
  const comparisonField: 'team'|'group'|'department' = filters.group ? 'team' : filters.department ? 'group' : 'department';
  const baseline = overall.status === 'reported' ? domains.map(domain => {
    const domainIndices = indices.filter(index => questions[index].domain === domain.id);
    return domainIndices.every(index => score(responses,[index]).status === 'reported') ?
      score(responses,domainIndices) : withheld;
  }) : [];
  return {
    mode:'demo' as const, campaign, status, filters, overall, domainScores, itemScores, baseline,
    filterOptions:Object.fromEntries(fields.map(field=>[field,options(field,filters)])),
    cohortCount:reportable ? cohort.length : null,
    responseRate:!filtered && reportable ? 100*cohort.length/campaign.population : null,
    comparisonField,
    comparisons:reportable ? options(comparisonField,filters).flatMap(label => {
      const rows = cohort.filter(row => row[comparisonField] === label);
      if (!indices.every(index => score(rows,[index]).status === 'reported')) return [];
      const metric = score(rows,indices);
      return metric.status === 'reported' ? [{label,metric}] : [];
    }) : [],
  };
}
export type DashboardData = ReturnType<typeof aggregate>;
