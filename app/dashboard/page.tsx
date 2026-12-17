import type {Metadata} from 'next';
import Link from 'next/link';
import {ShieldCheck,TrendingUp,TriangleAlert,UsersRound} from 'lucide-react';
import {Charts} from '@/components/charts';
import {FilterBar} from '@/components/filters';
import {CategoryBadge,MetricCells,Priorities,metricHeaders} from '@/components/evidence';
import {PageHeader} from '@/components/page-header';
import {QuestionTable} from '@/components/question-table';
import {Card} from '@/components/ui/card';
import {loadResults,type SearchParams} from '@/lib/results';
import {number,percent} from '@/lib/format';
import {labels} from '@/lib/catalogue';

export const metadata:Metadata = {title:'Culture dashboard'};
export default async function Dashboard({searchParams}:{searchParams:SearchParams}) {
  const result = await loadResults(searchParams);
  const heading = <PageHeader title="Safety culture dashboard" description="Explore workforce perceptions and patterns across teams, departments and demographics." campaign/>;
  if (!result.data) return <>{heading}<Card><p role="alert">{result.error}</p><Link className="inline-link" href="/dashboard">Reset filters</Link></Card></>;
  const {data,filters} = result;
  const whole = data.overall.status==='reported'?data.overall:null;
  const hasDomains = data.domainScores.some(domain=>domain.category!==null);
  const filtered = Object.keys(filters).length > 0;
  const kpis = [
    {title:'Completed responses',value:data.cohortCount===null?'—':number(data.cohortCount),detail:data.responseRate===null?filtered?'In selection':'Campaign coverage unavailable':`${percent(data.responseRate)} of ${data.campaign.population} eligible staff`,icon:UsersRound},
    {title:'Favourable answers',value:whole?percent(whole.favourable):'—',detail:whole?`${number(whole.nValid)} applicable ratings`:'Overall score withheld',icon:TrendingUp},
    {title:'Emerging strengths',value:hasDomains?data.domainScores.filter(domain=>domain.category==='strength').length:'—',detail:`Of ${data.domainScores.filter(domain=>domain.category!==null).length} reportable dimensions`,icon:ShieldCheck},
    {title:'Emerging concerns',value:hasDomains?data.domainScores.filter(domain=>domain.category==='concern').length:'—',detail:'Prioritise further enquiry',icon:TriangleAlert},
  ];
  return <>{heading}<FilterBar filters={filters} count={data.cohortCount}/>
    {data.status!=='ready'&&<p className="notice section-gap" role="status">{{
      empty:'No responses match this selection.',withheld:'Not enough responses to report this cohort.',
      insufficient:'Insufficient applicable answers to report the overall score.',
    }[data.status]}</p>}
    {data.cohortCount!==null&&<>
      <div className="four-grid section-gap">{kpis.map(({title,value,detail,icon:Icon},index)=><Card key={title} className="kpi">
        <div className="kpi-top"><h2>{title}</h2><span className={index===3?'icon-box amber':'icon-box'}><Icon size={18}/></span></div>
        <strong>{value}</strong><p>{detail}</p>
      </Card>)}</div>
      <Charts data={data}/>
      <Priorities data={data} filters={filters}/>
    </>}
    <p className="footnote"><ShieldCheck size={13}/> Perception survey · Exploratory thresholds · For group-level interpretation</p>
    {data.cohortCount!==null&&<>
      <Card className="section-gap">
        <h2>Dimension evidence</h2><p>Accessible view of the chart values, including applicable answers and N/A.</p>
        <div className="table-scroll" tabIndex={0} role="region" aria-label="Dimension evidence"><table>
          <thead><tr>{['Dimension','Signal',...metricHeaders,'All respondents'].map(label=><th key={label}>{label}</th>)}</tr></thead>
          <tbody>{data.domainScores.map((domain,index)=>{
            const baseline = data.baseline[index];
            return <tr key={domain.id}><th scope="row">{domain.name}</th><td>{domain.category?<CategoryBadge category={domain.category}/>: '—'}</td>
              <MetricCells metric={domain.metric}/><td>{domain.metric.status==='reported'&&baseline?.status==='reported'?percent(baseline.favourable):'—'}</td></tr>;
          })}</tbody>
        </table></div>
      </Card>
      <Card className="section-gap">
        <h2>Organisation comparison</h2><p>Reportable {labels[data.comparisonField].toLowerCase()} cohorts within this selection.</p>
        {data.comparisons.length?<div className="table-scroll" tabIndex={0} role="region" aria-label="Organisation comparison"><table>
          <thead><tr>{[labels[data.comparisonField],...metricHeaders].map(label=><th key={label}>{label}</th>)}</tr></thead>
          <tbody>{data.comparisons.map(({label,metric})=><tr key={label}><th scope="row">{label}</th><MetricCells metric={metric}/></tr>)}</tbody>
        </table></div>:<p>No reportable organisation cohorts in this selection.</p>}
      </Card>
      <QuestionTable items={data.itemScores}/>
    </>}
  </>;
}
