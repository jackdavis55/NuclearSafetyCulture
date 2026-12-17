'use client';

import Image from 'next/image';
import Link from 'next/link';
import {Copy,ExternalLink} from 'lucide-react';
import {useState} from 'react';
import {Button} from './ui/button';
import {Card} from './ui/card';

export function InvitationPreview({url,qr}:{url:string;qr:string}) {
  const [kind,setKind]=useState<'invite'|'reminder'>('invite');
  const [status,setStatus]=useState('');
  const subject = kind==='invite'?'Share your experience of nuclear safety culture':'Reminder to take the nuclear safety culture assessment';
  const copy = kind==='invite'?
    'We invite all eligible staff and contractors to take part in a voluntary nuclear safety culture assessment. Reflect on the last three months. The survey takes about 8–12 minutes and demographic information is optional. We will share aggregated findings and follow-up actions. Small cohorts will be withheld.' :
    'If you have yet to take part, please consider completing the voluntary nuclear safety culture assessment. The survey takes about 8–12 minutes. This general reminder is for all eligible staff and contractors.';
  const text = `${copy}\n\nExample closing date: 30 November 2026.\n${url}\n\nFor urgent safety matters, use established reporting arrangements.`;
  async function copyText(value:string,label:string) {
    try {await navigator.clipboard.writeText(value);setStatus(label+' copied.');}
    catch {setStatus('Clipboard unavailable. Select and copy the text directly.');}
  }
  return <div className="invite-grid">
    <Card><div className="tab-list" aria-label="Invitation preview">
      <button aria-pressed={kind==='invite'} onClick={()=>setKind('invite')}>Invitation</button>
      <button aria-pressed={kind==='reminder'} onClick={()=>setKind('reminder')}>Reminder</button>
    </div><h2>{subject}</h2><p className="invite-text">{text}</p>
      <Button variant="outline" onClick={()=>copyText(subject+'\n\n'+text,'Preview')}><Copy size={16}/> Copy {kind==='invite'?'invitation':'reminder'} text</Button>
    </Card>
    <Card className="qr-card"><h2>Survey link & QR code</h2><p>Opens the public practice survey.</p>
      <Image src={qr} width={184} height={184} alt="QR code for the public practice survey" unoptimized/>
      <label>Practice survey link<input readOnly value={url}/></label>
      <div className="button-row"><Button onClick={()=>copyText(url,'Link')}><Copy size={16}/> Copy link</Button><Button asChild variant="outline"><Link href="/survey/demo-2026">Open survey <ExternalLink size={15}/></Link></Button></div>
    </Card>
    <p className="copy-status" role="status">{status}</p>
  </div>;
}
