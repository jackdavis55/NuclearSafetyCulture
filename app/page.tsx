import Link from 'next/link';
import {ArrowRight, ChartRadar, ClipboardList, ShieldCheck, Target, UsersRound} from 'lucide-react';
import {Button} from '@/components/ui/button';
import {Card} from '@/components/ui/card';

const steps=[
  {icon:ClipboardList,title:'Invite & listen',text:'Share a voluntary 36-question assessment and invite staff to reflect on their last three months at work.'},
  {icon:ChartRadar,title:'Understand patterns',text:'Compare group-level response distributions and explore emerging strengths, concerns and areas for improvement.'},
  {icon:Target,title:'Act and reassess',text:'Review survey signals alongside other evidence, agree actions and check their effectiveness over time.'},
];
export default function Home() {
  return <>
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">Safety culture assessment</p>
        <h1>Understand the culture behind nuclear safety.</h1>
        <p>Listen to the workforce, identify emerging patterns, and agree targeted improvements.</p>
        <div className="button-row">
          <Button asChild><Link href="/survey/demo-2026">Start the demo survey <ArrowRight size={17}/></Link></Button>
          <Button asChild variant="outline"><Link href="/dashboard">Explore results</Link></Button>
        </div>
      </div>
      <div className="hero-graphic" aria-hidden="true"><div/><div/><div/><ChartRadar size={120} strokeWidth={0.8}/></div>
    </section>
    <section className="section-gap"><h2>How the assessment works</h2><div className="three-grid">
      {steps.map(({icon:Icon,title,text})=><Card key={title}><span className="icon-box"><Icon size={20}/></span><h3>{title}</h3><p>{text}</p></Card>)}
    </div></section>
    <div className="two-grid section-gap">
      <Card><ShieldCheck className="text-teal" size={23}/><h2>Confidentiality</h2><p>Results are reported in groups. Small cohorts are withheld and demographic questions are optional. The demo uses fictional responses and practice answers stay in the browser session.</p></Card>
      <Card><UsersRound className="text-teal" size={23}/><h2>Framework and interpretation</h2><p>The original questionnaire draws on IAEA, INPO, WANO, NRC and ONR concepts. Treat its scores as staff perceptions and review them alongside other evidence.</p><Link className="inline-link" href="/methodology">View methodology and source links <ArrowRight size={15}/></Link></Card>
    </div>
  </>;
}
