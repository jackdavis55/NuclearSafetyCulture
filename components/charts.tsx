'use client';

import {Bar,BarChart,PolarAngleAxis,PolarGrid,PolarRadiusAxis,Radar,RadarChart,ResponsiveContainer,Tooltip,XAxis,YAxis} from 'recharts';
import type {DashboardData} from '@/lib/scoring';
import {Card} from './ui/card';
import {percent} from '@/lib/format';

export function Charts({data}:{data:DashboardData}) {
  const rows = data.domainScores.flatMap((domain,index)=>{
    if (domain.metric.status !== 'reported') return [];
    const baseline = data.baseline[index];
    return [{name:domain.name,short:domain.short,selected:domain.metric.favourable,
      baseline:baseline?.status==='reported'?baseline.favourable:undefined,...domain.metric}];
  });
  if (!rows.length) return null;
  return <div className="chart-grid section-gap">
    <Card className="chart-card">
      <div className="section-heading"><div><h2>Culture profile</h2><p>Favourable answers by dimension</p></div><span className="badge">0–100%</span></div>
      {rows.length===data.domainScores.length ? <>
        <div className="radar-plot" aria-hidden="true">
          <ResponsiveContainer width="100%" height="100%">
            <RadarChart accessibilityLayer={false} data={rows} outerRadius="72%">
              <PolarGrid stroke="#d5e5df"/>
              <PolarAngleAxis dataKey="short" tick={{fill:'#375d54',fontSize:11,fontWeight:600}}/>
              <PolarRadiusAxis angle={90} domain={[0,100]} tickCount={5} tick={false} axisLine={false}/>
              <Radar name="All respondents" dataKey="baseline" stroke="#729e93" strokeDasharray="4 4" fill="none" isAnimationActive={false}/>
              <Radar name="Selected cohort" dataKey="selected" stroke="#087e72" strokeWidth={2} fill="#36bda4" fillOpacity={0.27} dot={{r:3,fill:'#087e72',stroke:'#fff'}} isAnimationActive={false}/>
              <Tooltip content={({active,payload})=>{
                const row = payload?.[0]?.payload as typeof rows[number] | undefined;
                return active && row ? <div className="chart-tooltip"><strong>{row.name}</strong><br/>{percent(row.favourable)} favourable<br/>{row.nValid.toLocaleString('en-GB')} applicable · {row.nRespondents} respondents</div> : null;
              }}/>
            </RadarChart>
          </ResponsiveContainer>
        </div>
        <div className="legend"><span><i className="line selected"/>Selected cohort</span><span><i className="line baseline"/>All respondents</span></div>
      </> : <p className="notice">The profile requires reportable scores for all nine dimensions.</p>}
    </Card>
    <Card className="chart-card">
      <div className="section-heading"><div><h2>Response distribution</h2><p>Likert responses aggregated by dimension</p></div><span className="badge">36 items</span></div>
      <div className="distribution" aria-hidden="true">
        <div className="distribution-rows">{rows.map(row=><div key={row.name} title={row.name}>{row.name}</div>)}</div>
        <div className="bar-plot">
          <ResponsiveContainer width="100%" height={rows.length*26+27}>
            <BarChart accessibilityLayer={false} data={rows} layout="vertical" barSize={13} margin={{left:5,right:14,top:0,bottom:0}}>
              <XAxis type="number" domain={[0,100]} ticks={[0,50,100]} tickFormatter={n=>n+'%'} tickLine={false} axisLine={false} tick={{fontSize:10,fill:'#526d65'}} height={27}/>
              <YAxis type="category" dataKey="name" hide/>
              <Bar dataKey="favourable" stackId="response" fill="#149985" isAnimationActive={false}/>
              <Bar dataKey="neutral" stackId="response" fill="#c5d4d0" isAnimationActive={false}/>
              <Bar dataKey="unfavourable" stackId="response" fill="#d99b62" isAnimationActive={false}/>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="distribution-rows percentages">{rows.map(row=><strong key={row.name}>{percent(row.favourable)}</strong>)}</div>
      </div>
      <div className="legend"><span><i className="favourable"/>Favourable</span><span><i className="neutral"/>Neutral</span><span><i className="unfavourable"/>Unfavourable</span></div>
    </Card>
  </div>;
}
