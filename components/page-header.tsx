import {CalendarDays} from 'lucide-react';
import type {ReactNode} from 'react';

export function PageHeader({title,description,campaign=false}:{title:string;description:ReactNode;campaign?:boolean}) {
  return <div className="page-header">
    <div><p className="eyebrow">Safety culture assessment</p><h1>{title}</h1><p className="subtitle">{description}</p></div>
    {campaign && <div className="campaign"><CalendarDays size={19}/><div><strong>Pulse 2026</strong><small>02–30 Nov · Closed</small></div></div>}
  </div>;
}
