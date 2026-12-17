'use client';

import {useTransition} from 'react';
import {usePathname,useRouter} from 'next/navigation';
import {SlidersHorizontal} from 'lucide-react';
import {allLabels,changeFilter,fields,filterQuery,labels,options,type Filters,type Field} from '@/lib/catalogue';

export function SelectFields({value,onChange,survey=false,disabled=false}:{value:Filters;onChange:(field:Field,value:string)=>void;survey?:boolean;disabled?:boolean}) {
  return <div className="fields">
    {fields.map(field=>{
      const choices = options(field,value);
      return <label key={field}><span id={`field-${field}-label`}>{labels[field]}</span>
        <select aria-labelledby={`field-${field}-label`} value={value[field]??''} disabled={disabled || choices.length===0} onChange={event=>onChange(field,event.target.value)}>
          <option value="">{survey?'Not specified':allLabels[field]}</option>
          {choices.map(choice=><option key={choice}>{choice}</option>)}
        </select>
      </label>;
    })}
  </div>;
}
export function FilterBar({filters,count}:{filters:Filters;count:number|null}) {
  const router = useRouter();
  const path = usePathname();
  const [pending,startTransition] = useTransition();
  function apply(next:Filters) {
    startTransition(()=>router.replace(path+filterQuery(next),{scroll:false}));
  }
  return <section className="card filter-card" aria-busy={pending}>
    <details open>
      <summary><SlidersHorizontal size={16}/> Demographic filters</summary>
      <button className="reset" type="button" onClick={()=>apply({})}>Reset filters</button>
      <SelectFields value={filters} disabled={pending} onChange={(field,value)=>apply(changeFilter(filters,field,value))}/>
      {Object.keys(filters).length>0 && <div className="filter-pills">
        {fields.filter(field=>filters[field]).map(field=><button key={field} onClick={()=>apply(changeFilter(filters,field,''))} aria-label={`Clear ${labels[field]}`}>{filters[field]} ×</button>)}
      </div>}
    </details>
    <span className="sr-only" role="status">{pending?'Updating results':count===null?'Cohort count unavailable':`${count} completed responses in selection`}</span>
  </section>;
}
