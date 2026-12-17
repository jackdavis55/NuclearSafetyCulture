import {CircleAlert, CircleCheck, TrendingUp} from 'lucide-react';
import Link from 'next/link';
import {categoryLabels,type Category,type DashboardData,type Metric} from '@/lib/scoring';
import {filterQuery, type Filters} from '@/lib/catalogue';
import {number,percent} from '@/lib/format';
import {Card} from './ui/card';

export const followUps:Record<string,string> = {
  accountability:'Share effective ownership and follow-through.',
  learning:'Review how lessons become everyday practice.',
  resolution:'Review corrective-action closure, effectiveness and recurrence.',
  speaking:'Explore barriers to raising safety concerns through independent listening.',
};
export function followUp(id:string) {
  return followUps[id] ?? 'Review this pattern with interviews, observations and independent assurance evidence.';
}
export function CategoryBadge({category}:{category:Category}) {
  const Icon = category==='concern'?CircleAlert:category==='strength'?CircleCheck:TrendingUp;
  return <span className={`badge ${category}`}><Icon size={13}/>{categoryLabels[category]}</span>;
}
export function Priorities({data,filters}:{data:DashboardData;filters:Filters}) {
  const cards = (['strength','concern','afi'] as const).flatMap(category=>{
    const matches = data.domainScores.flatMap(domain=>domain.category===category && domain.metric.status==='reported'?[{...domain,metric:domain.metric}]:[]);
    matches.sort((a,b)=>category==='strength'?b.metric.favourable-a.metric.favourable:a.metric.favourable-b.metric.favourable);
    return matches.slice(0,1).map(domain=>({...domain,category}));
  });
  if (!cards.length) return null;
  return <section className="section-gap">
    <div className="section-heading"><h2>Emerging priorities</h2><Link className="inline-link" href={'/findings'+filterQuery(filters)}>View all findings →</Link></div>
    <div className="three-grid">{cards.map(domain=><Card key={domain.id} className="priority">
      <CategoryBadge category={domain.category}/><h3>{domain.name}</h3>
      <div className="priority-value"><strong>{percent(domain.metric.favourable)}</strong><small>favourable · {domain.metric.nRespondents} respondents</small></div>
      <p>{followUp(domain.id)}</p>
    </Card>)}</div>
  </section>;
}
export function MetricCells({metric,mean=false}:{metric:Metric;mean?:boolean}) {
  if (metric.status === 'withheld') return <td colSpan={mean?7:6}>Withheld</td>;
  return <>
    {mean&&<td>{metric.mean.toFixed(1)}</td>}
    <td>{percent(metric.favourable)}</td><td>{percent(metric.neutral)}</td><td>{percent(metric.unfavourable)}</td>
    <td>{number(metric.nValid)}</td><td>{number(metric.nRespondents)}</td>
    <td>{number(metric.nNA)} ({percent(metric.naShare)}){metric.naShare>30&&<span className="caution"> · Review applicability</span>}</td>
  </>;
}
export const metricHeaders = ['Favourable','Neutral','Unfavourable','Applicable','Respondents','N/A'];
