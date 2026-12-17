'use client';

import Link from 'next/link';
import {ArrowLeft,ArrowRight,CheckCircle2,ShieldCheck} from 'lucide-react';
import {useEffect,useRef,useState} from 'react';
import {changeFilter,domains,questions,scale,type Filters,type Rating} from '@/lib/catalogue';
import {SelectFields} from './filters';
import {Button} from './ui/button';
import {Card} from './ui/card';

const ratings = [1,2,3,4,5,null] as const;
const review = domains.length+2;
const done = review+1;

export function Survey() {
  const [step,setStep] = useState(0);
  const [acknowledged,setAcknowledged] = useState(false);
  const [demographics,setDemographics] = useState<Filters>({});
  const [answers,setAnswers] = useState<Partial<Record<string,Rating>>>({});
  const [error,setError] = useState('');
  const [editing,setEditing] = useState(false);
  const heading = useRef<HTMLHeadingElement>(null);
  const exit = useRef<HTMLDialogElement>(null);
  const leaving = useRef(false);
  const exitTarget = useRef('/');
  const active = step>0 && step<done;
  const section = domains[step-2];
  const items = section ? questions.filter(item=>item.domain===section.id) : [];
  const answered = Object.keys(answers).length;
  useEffect(()=>{
    if (!active) return;
    function warn(event:BeforeUnloadEvent) { if (!leaving.current) event.preventDefault(); }
    function guardNavigation(event:MouseEvent) {
      const target = event.target instanceof Element ? event.target.closest('a[href]') : null;
      if (!(target instanceof HTMLAnchorElement) || event.ctrlKey || event.metaKey || event.shiftKey || target.hash==='#main') return;
      if (target.origin!==window.location.origin || target.pathname===window.location.pathname) return;
      event.preventDefault();
      event.stopPropagation();
      exitTarget.current=target.href;
      exit.current?.showModal();
    }
    window.addEventListener('beforeunload',warn);
    document.addEventListener('click',guardNavigation,true);
    return ()=>{
      window.removeEventListener('beforeunload',warn);
      document.removeEventListener('click',guardNavigation,true);
    };
  },[active]);
  useEffect(()=>{if (step) heading.current?.focus();},[step]);
  function go(next:number) {setError('');setStep(next);}
  function advance() {
    if (step===0&&!acknowledged) {
      setError('Confirm that you have read the information to continue.');
      document.getElementById('acknowledge')?.focus();
      return;
    }
    const unanswered = items.find(item=>!Object.hasOwn(answers,item.id));
    if (unanswered) {
      setError('Choose a response or N/A for each statement to continue.');
      document.getElementById(unanswered.id+'-1')?.focus();
      return;
    }
    if (editing) {setEditing(false);go(review);}
    else go(step+1);
  }
  function complete() {
    if (!acknowledged || questions.some(item=>!Object.hasOwn(answers,item.id))) {
      setError('Complete all 36 statements and accept the acknowledgement.');
      return;
    }
    setAnswers({});
    setDemographics({});
    setAcknowledged(false);
    go(done);
  }
  return <div className="survey-layout">
    {step<done&&<div className="survey-progress"><div><strong>{answered} of 36 answered</strong><span>{step===0?'Introduction':step===1?'About you':step===review?'Review':`Section ${step-1} of 9`}</span></div>
      <progress max={36} value={answered} aria-label="Survey answer progress"/>
    </div>}
    <Card className="survey-card">
      {step===0&&<>
        <span className="badge">Practice survey · 8–12 minutes</span>
        <h2 ref={heading} tabIndex={-1}>Before you begin</h2>
        <p>This assessment helps us understand how nuclear safety is valued and practised across the organisation. Please answer based on your own experience of work during the past three months. Participation is voluntary and demographic details are optional. Choose “Not applicable / unable to judge” if you cannot reasonably assess a statement.</p>
        <p>Results are reported in groups, with small cohorts withheld. Do not include names, identifying details or security-sensitive information. For urgent safety concerns, use your organisation’s established reporting and escalation arrangements.</p>
        <p className="notice"><ShieldCheck size={18}/> Your practice responses stay in this browser session and are cleared on completion or exit.</p>
        <label className="check-label"><input id="acknowledge" type="checkbox" checked={acknowledged} onChange={event=>setAcknowledged(event.target.checked)}/> I have read the information and understand this is a voluntary practice survey.</label>
      </>}
      {step===1&&<>
        <h2 ref={heading} tabIndex={-1}>About you</h2>
        <p>These fields are optional. You can leave any field as “Not specified”.</p>
        <SelectFields survey value={demographics} onChange={(field,value)=>setDemographics(current=>changeFilter(current,field,value))}/>
      </>}
      {section&&<>
        <h2 ref={heading} tabIndex={-1}>{section.name}</h2>
        {items.map(item=><fieldset key={item.id} className="survey-question">
          <legend><span>{item.id}</span> {item.text}</legend>
          <div className="radio-grid">{ratings.map(rating=>{
            const key = String(rating) as keyof typeof scale;
            return <label className="radio-option" key={key}><input type="radio" name={item.id} id={item.id+'-'+key}
              checked={Object.hasOwn(answers,item.id)&&answers[item.id]===rating}
              onChange={()=>{setAnswers(current=>({...current,[item.id]:rating}));setError('');}}/>{scale[key]}</label>;
          })}</div>
        </fieldset>)}
      </>}
      {step===review&&<>
        <h2 ref={heading} tabIndex={-1}>Review your answers</h2>
        <p>Check your responses before submitting the practice assessment.</p>
        <details className="review-section">
          <summary>Optional demographics</summary>
          <p>{Object.values(demographics).join(' · ') || 'Not specified'}</p>
          <Button variant="outline" onClick={()=>{setEditing(true);go(1);}}>Edit demographics</Button>
        </details>
        {domains.map((domain,index)=><details className="review-section" key={domain.id}>
          <summary>{domain.name}</summary>
          <ul>{questions.filter(item=>item.domain===domain.id).map(item=><li key={item.id}><strong>{item.id}</strong> {item.text}<br/><span>{scale[String(answers[item.id]) as keyof typeof scale]}</span></li>)}</ul>
          <Button variant="outline" onClick={()=>{setEditing(true);go(index+2);}}>Edit {domain.name.toLowerCase()}</Button>
        </details>)}
      </>}
      {step===done&&<div className="thanks">
        <CheckCircle2 size={40}/><h2 ref={heading} tabIndex={-1}>Thanks for taking the practice survey</h2>
        <p>Nothing has been added to published demo data.</p>
        <Button asChild><Link href="/dashboard">Explore demo results <ArrowRight size={16}/></Link></Button>
      </div>}
      {error&&<p className="error" role="alert">{error}</p>}
      {step<done&&<div className="wizard-actions">
        {step>0?<Button variant="outline" onClick={()=>{if (editing) {setEditing(false);go(review);} else go(step-1);}}><ArrowLeft size={16}/>{editing?'Back to review':'Back'}</Button>:
          <Button asChild variant="ghost"><Link href="/">Exit survey</Link></Button>}
        {step===review?<Button onClick={complete}>Submit assessment <CheckCircle2 size={16}/></Button>:
          <Button onClick={advance}>{editing?'Return to review':step===0?'Begin survey':'Next'} <ArrowRight size={16}/></Button>}
      </div>}
    </Card>
    <dialog ref={exit} className="confirm-dialog" aria-labelledby="exit-title">
      <h2 id="exit-title">Leave the practice survey?</h2><p>Your progress will be cleared.</p>
      <div className="button-row">
        <Button variant="outline" onClick={()=>exit.current?.close()}>Keep answering</Button>
        <Button onClick={()=>{leaving.current=true;window.location.assign(exitTarget.current);}}>Leave survey</Button>
      </div>
    </dialog>
  </div>;
}
