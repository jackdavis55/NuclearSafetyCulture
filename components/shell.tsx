'use client';

import Link from 'next/link';
import {usePathname} from 'next/navigation';
import {Atom, BookOpen, ChartNoAxesCombined, ClipboardList, Home, LayoutDashboard, Mail, Menu, ShieldCheck, X} from 'lucide-react';
import {useRef,type ReactNode} from 'react';
import {Button} from './ui/button';

const links = [
  {href:'/',label:'Overview',icon:Home},
  {href:'/dashboard',label:'Culture dashboard',icon:LayoutDashboard},
  {href:'/findings',label:'Findings & AFIs',icon:ChartNoAxesCombined},
  {href:'/survey/demo-2026',label:'Assessment survey',icon:ClipboardList},
  {href:'/invitations',label:'Invitations',icon:Mail},
  {href:'/methodology',label:'Methodology',icon:BookOpen},
];

export function Shell({children,backend}:{children:ReactNode;backend:string}) {
  const path = usePathname();
  const modal = useRef<HTMLDialogElement>(null);
  const current = links.find(link=>link.href === path)?.label ?? 'Assessment workspace';
  function navigation() {
    return <>
      <Link href="/" className="brand" onClick={()=>modal.current?.close()}>
        <span className="brand-icon"><Atom size={27}/></span>
        <span><strong>Nuclear Safety<br/>Culture</strong><small>Assessment platform</small></span>
      </Link>
      <div className="nav-label">Workspace</div>
      <nav aria-label="Workspace">
        {links.map(({href,label,icon:Icon})=><Link key={href} className="nav-link" href={href}
          aria-current={path===href?'page':undefined} onClick={()=>modal.current?.close()}><Icon size={18}/>{label}</Link>)}
      </nav>
      <div className="sidebar-bottom">
        <div className="confidential"><strong><ShieldCheck size={16}/> Confidentiality</strong><p>Group results only.<br/>Small cohorts withheld.</p></div>
        <small>Synthetic dataset · v1.0 · {backend === 'fixture' ? 'Fixture' : 'Supabase'}</small>
      </div>
    </>;
  }
  return <>
    <a className="skip" href="#main">Skip to content</a>
    <aside className="sidebar">{navigation()}</aside>
    <dialog className="mobile-menu" ref={modal} aria-label="Workspace navigation">
      <Button variant="ghost" className="close-menu" aria-label="Close menu" onClick={()=>modal.current?.close()}><X size={20}/></Button>
      {navigation()}
    </dialog>
    <div className="shell-main">
      <header className="topbar">
        <Button variant="ghost" className="menu-trigger" aria-label="Open menu" onClick={()=>modal.current?.showModal()}><Menu size={20}/></Button>
        <span className="breadcrumb">Assessment workspace <span>/</span> </span><strong className="current-page">{current}</strong>
        <span className="demo-banner"><i/> Synthetic demo · no real staff data</span>
      </header>
      <main id="main" tabIndex={-1}>{children}</main>
    </div>
  </>;
}
