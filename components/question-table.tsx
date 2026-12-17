'use client';

import {useState} from 'react';
import {classify,type DashboardData} from '@/lib/scoring';
import {CategoryBadge, MetricCells, metricHeaders} from './evidence';
import {Card} from './ui/card';

export function QuestionTable({items}:{items:DashboardData['itemScores']}) {
  const [order,setOrder] = useState('catalogue');
  const rows = [...items];
  if (order !== 'catalogue') rows.sort((a,b)=>{
    if (a.metric.status === 'withheld') return b.metric.status === 'withheld' ? 0 : 1;
    if (b.metric.status === 'withheld') return -1;
    return (a.metric.favourable-b.metric.favourable)*(order==='ascending'?1:-1);
  });
  return <Card className="section-gap">
    <div className="section-heading"><div><h2>Question evidence</h2><p>Item results and concern flags</p></div>
      <label>Sort by <select value={order} onChange={event=>setOrder(event.target.value)}>
        <option value="catalogue">Question ID</option><option value="ascending">Favourable ↑</option><option value="descending">Favourable ↓</option>
      </select></label>
    </div>
    <div className="table-scroll" tabIndex={0} role="region" aria-label="Question evidence">
      <table><thead><tr>{['Item','Statement','Traits','Mean',...metricHeaders].map(label=><th key={label}>{label}</th>)}</tr></thead>
        <tbody>{rows.map(item=><tr key={item.id}><th scope="row">{item.id}</th><td className="statement">{item.text}
          {item.metric.status==='reported'&&classify(item.metric)==='concern'&&<div className="item-flag"><CategoryBadge category="concern"/></div>}
        </td><td>{item.traitRefs}</td><MetricCells metric={item.metric} mean/></tr>)}</tbody>
      </table>
    </div>
  </Card>;
}
