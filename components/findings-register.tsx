'use client';

import {useRef,useState} from 'react';
import {Search,X} from 'lucide-react';
import {CategoryBadge,followUp} from './evidence';
import {Button} from './ui/button';
import {Card} from './ui/card';
import {categoryLabels,classify,type Category,type DashboardData} from '@/lib/scoring';
import {number,percent} from '@/lib/format';

const tabs = [['all','All'],['strength','Strengths'],['concern','Concerns'],['afi','AFIs'],['monitor','Monitor']] as const;
export function FindingsRegister({data}:{data:DashboardData}) {
  const [category,setCategory] = useState<Category|'all'>('all');
  const [query,setQuery] = useState('');
  const [selected,setSelected] = useState<string|null>(null);
  const drawer = useRef<HTMLDialogElement>(null);
  const cards = data.domainScores.flatMap(domain=>domain.category && domain.metric.status==='reported'?[{...domain,category:domain.category,metric:domain.metric}]:[]);
  const matches = cards.filter(domain=>{
    const items = data.itemScores.filter(item=>item.domain===domain.id);
    const term = query.trim().toLowerCase();
    return (category==='all'||category===domain.category) && (
      domain.name.toLowerCase().includes(term)||items.some(item=>`${item.id} ${item.text}`.toLowerCase().includes(term))
    );
  });
  const selectedDomain = cards.find(domain=>domain.id===selected);
  const scope = Object.values(data.filters).join(' · ') || 'All respondents';
  return <>
    <div className="register-tools section-gap">
      <div className="tab-list" aria-label="Finding category">{tabs.map(([value,label])=><button key={value} aria-pressed={category===value} onClick={()=>setCategory(value)}>{label}</button>)}</div>
      <label className="search"><Search size={16}/><input type="search" placeholder="Search dimensions or items" aria-label="Search dimensions or items" value={query} onChange={event=>setQuery(event.target.value)}/></label>
    </div>
    {matches.length===0&&<p className="notice" role="status">{data.status==='withheld'?'Not enough responses to report this cohort.':'No reportable findings match this selection.'}</p>}
    <div className="three-grid section-gap">
      {matches.map(domain=><Card className="finding-card" key={domain.id}>
        <div className="section-heading"><CategoryBadge category={domain.category}/><span className="badge">Synthetic</span></div>
        <h2>{domain.name}</h2><div className="priority-value"><strong>{percent(domain.metric.favourable)}</strong><small>favourable</small></div>
        <p>{percent(domain.metric.unfavourable)} unfavourable · {number(domain.metric.nValid)} applicable · {domain.metric.nRespondents} respondents</p>
        <p>{scope}</p><p>{followUp(domain.id)}</p>
        <Button variant="outline" onClick={()=>{setSelected(domain.id);drawer.current?.showModal();}}>View evidence</Button>
      </Card>)}
    </div>
    <dialog className="evidence-drawer" ref={drawer} aria-labelledby="evidence-title">
      <Button variant="ghost" className="drawer-close" onClick={()=>drawer.current?.close()} aria-label="Close evidence"><X size={20}/></Button>
      {selectedDomain&&<>
        <CategoryBadge category={selectedDomain.category}/><h2 id="evidence-title">{selectedDomain.name}</h2>
        <p>{data.campaign.title} · v{data.campaign.questionSetVersion} · {scope}</p>
        <p>{percent(selectedDomain.metric.favourable)} favourable · {percent(selectedDomain.metric.unfavourable)} unfavourable</p>
        <p>{number(selectedDomain.metric.nValid)} applicable answers from {selectedDomain.metric.nRespondents} respondents. {percent(selectedDomain.metric.naShare)} N/A.</p>
        <h3>Item evidence</h3>
        <ul className="item-evidence">{data.itemScores.filter(item=>item.domain===selectedDomain.id).map(item=><li key={item.id}>
          <strong>{item.id}</strong> {item.text}
          <p>{item.metric.status==='reported'? `${percent(item.metric.favourable)} favourable · ${percent(item.metric.unfavourable)} unfavourable · ${item.metric.nRespondents} respondents · ${categoryLabels[classify(item.metric)]}`:'Withheld'}</p>
          <small>INPO/WANO {item.traitRefs} · ONR {item.onrAttribute} · INSAG-4 {item.insagSection}</small>
        </li>)}</ul>
        <h3>Framework mapping</h3><p>INPO/WANO {selectedDomain.inpoWano} · NRC {selectedDomain.nrc} · ONR {selectedDomain.onr} · INSAG-4 {selectedDomain.insagSection}</p>
        <h3>Review guidance</h3><p>{followUp(selectedDomain.id)} Review the emerging signal with contextual evidence before confirming a finding or opening an action.</p>
      </>}
    </dialog>
  </>;
}
