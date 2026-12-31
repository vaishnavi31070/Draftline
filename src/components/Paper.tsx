import type {Resume} from '../types/resume';
import {PERSONAL,SECTIONS} from '../data/sample';

export default function Paper({r}:{r:Resume}){
 const t=r.template, show=(s:string)=>!r.hidden.includes(s);
 const head=<header className={t==='classic'?'border-b-2 border-slate-800 pb-3 text-center':t==='banner'?'-m-8 mb-4 bg-slate-800 p-8 text-white':'border-l-8 border-teal-700 pl-4'}>
  <h2 className="text-3xl font-bold">{r.personal.name||'Your name'}</h2>
  <p className="mt-1 text-xs break-words">{PERSONAL.slice(1).map(k=>r.personal[k]).filter(Boolean).join('  |  ')}</p></header>;
 const Block=({title,children}:any)=><section className={`mt-4 ${t==='sidebar'?'grid grid-cols-[7rem_1fr] gap-3 border-t border-slate-200 pt-3':''}`}>
  <h3 className={`mb-1 text-sm font-bold ${t==='classic'?'border-b border-slate-300':'text-teal-800'}`}>{title}</h3><div className="min-w-0">{children}</div></section>;
 if(t==='split'){const side=['Skills','Certifications','Languages'];
  const col=(left:boolean)=>Object.entries(SECTIONS).filter(([s])=>side.includes(s)===left&&show(s)&&r.lists[s]?.length>0).map(([s,f])=><section key={s} className="mt-4"><h3 className="mb-1 text-sm font-bold">{s}</h3>{r.lists[s].map((row,i)=><div key={i} className="mb-2"><b>{row[f[0]]}</b><p className="whitespace-pre-line">{f.slice(1).map(k=>row[k]).filter(Boolean).join(left?', ':'\n')}</p></div>)}</section>);
  return <article className="grid min-h-[780px] w-full grid-cols-[34%_1fr] break-words bg-white text-[13px] leading-relaxed text-slate-800 shadow-xl print:shadow-none">
   <div className="bg-slate-900 p-5 text-slate-100" style={{printColorAdjust:'exact',WebkitPrintColorAdjust:'exact'}}><h2 className="text-2xl font-bold">{r.personal.name||'Your name'}</h2>{PERSONAL.slice(1).map(k=><p key={k} className="text-xs">{r.personal[k]}</p>)}{col(true)}</div>
   <div className="min-w-0 p-6">{show('Summary')&&<p>{r.summary}</p>}{col(false)}</div></article>}
 return <article className={`min-h-[780px] w-full break-words bg-white p-8 text-[13px] leading-relaxed text-slate-800 shadow-xl print:shadow-none ${t==='classic'?'font-serif':'font-sans'}`}>
  {head}
  {show('Summary')&&r.summary&&<Block title="Summary"><p>{r.summary}</p></Block>}
  {Object.entries(SECTIONS).map(([s,fields])=>show(s)&&r.lists[s]?.length>0&&<Block key={s} title={s}>
   {r.lists[s].map((row,i)=>{const [a,...rest]=fields;const meta=rest.filter(f=>!['details','description','skills'].includes(f)).map(f=>row[f]).filter(Boolean).join(', ');
    return <div key={i} className="mb-1.5"><b>{row[a]}</b>{meta&&<span> · {meta}</span>}<p className="whitespace-pre-line">{row.skills||row.details||row.description}</p></div>})}
  </Block>)}
 </article>}
