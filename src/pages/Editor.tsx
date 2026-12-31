import type React from 'react';
import type {Resume,Row,Template} from '../types/resume';
import Btn from '../components/Btn';
import Field from '../components/Field';
import Paper from '../components/Paper';
import {PERSONAL,SECTIONS} from '../data/sample';

type Props={draft:Resume;dirty:boolean;tab:'edit'|'preview';setTab:(t:'edit'|'preview')=>void;change:(p:Partial<Resume>)=>void;save:()=>void;back:()=>void};

export default function Editor({draft,dirty,tab,setTab,change,save,back}:Props){
 const pdf=()=>{setTab('preview');setTimeout(()=>window.print(),100)};
 const rows=(s:string,next:Row[])=>change({lists:{...draft.lists,[s]:next}});
 const toggle=(s:string)=>change({hidden:draft.hidden.includes(s)?draft.hidden.filter(x=>x!==s):[...draft.hidden,s]});
 const Section=(s:string,body:React.ReactNode)=>{const off=draft.hidden.includes(s);return <details key={s} className="rounded-xl border border-line bg-card p-4">
  <summary className="cursor-pointer font-semibold">{s}{off&&<span className="text-mute"> (removed)</span>}</summary>
  <div className="mt-3 space-y-3">{!off&&body}<Btn kind={off?'ghost':'danger'} onClick={()=>toggle(s)}>{off?'Add section back':'Remove section'}</Btn></div></details>};
 return <div>
  <header className="noprint sticky top-0 z-10 flex flex-wrap items-center gap-2 border-b border-line bg-card p-3">
   <Btn kind="ghost" onClick={back}>Back to dashboard</Btn>
   <input aria-label="Resume title" value={draft.title} onChange={e=>change({title:e.target.value})} className="min-w-0 flex-1 rounded-lg bg-transparent px-2 py-2 font-semibold"/>
   <span className="text-xs text-mute">{dirty?'Unsaved changes':'No unsaved changes'}</span>
   <Btn kind="ghost" onClick={()=>setTab(tab==='edit'?'preview':'edit')}>{tab==='edit'?'Preview':'Edit'}</Btn><Btn kind="ghost" onClick={pdf}>Download PDF</Btn><Btn onClick={save}>Save resume</Btn></header>
  <main className={`mx-auto grid gap-6 p-4 ${tab==='edit'?'max-w-7xl lg:grid-cols-2':'max-w-3xl'}`}>
   {tab==='edit'&&<div className="noprint space-y-3">
    <label className="block text-sm font-medium">Template<select value={draft.template} onChange={e=>change({template:e.target.value as Template})} className="ml-3 rounded-lg border border-line bg-card p-2 capitalize"><option>classic</option><option>sidebar</option><option>banner</option><option>split</option></select></label>
    <details open className="rounded-xl border border-line bg-card p-4"><summary className="font-semibold">Personal information</summary><div className="mt-3 grid gap-3 sm:grid-cols-2">{PERSONAL.map(k=><Field key={k} label={k} value={draft.personal[k]||''} onChange={v=>change({personal:{...draft.personal,[k]:v}})} error={k==='email'&&draft.personal.email&&!draft.personal.email.includes('@')?'Email needs an @':undefined}/>)}</div></details>
    {Section('Summary',<Field area label="Professional summary" value={draft.summary} onChange={v=>change({summary:v})}/>)}
    {Object.entries(SECTIONS).map(([s,fields])=>Section(s,<>
     {draft.lists[s].map((row,i)=><div key={i} className="grid gap-3 border-b border-line pb-3 sm:grid-cols-2">{fields.map(f=><Field key={f} label={f} area={f==='details'||f==='description'} value={row[f]||''} onChange={v=>rows(s,draft.lists[s].map((x,j)=>j===i?{...x,[f]:v}:x))}/>)}
      <Btn kind="danger" onClick={()=>rows(s,draft.lists[s].filter((_,j)=>j!==i))}>Remove entry</Btn></div>)}
     {!draft.lists[s].length&&<p className="text-sm text-mute">Nothing here yet.</p>}
     <Btn kind="ghost" onClick={()=>rows(s,[...draft.lists[s],{}])}>Add entry</Btn></>))}
   </div>}
   <div className={`printable lg:sticky lg:top-20 lg:max-h-[calc(100vh-6rem)] lg:self-start lg:overflow-auto ${tab==='edit'?'hidden lg:block':''}`}><Paper r={draft}/></div>
  </main></div>}
