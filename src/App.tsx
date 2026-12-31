import {useState,useEffect} from 'react';
import type React from 'react';
import type {Resume,Row,View} from './types/resume';
import Btn from './components/Btn';
import Landing from './pages/Landing';
import Auth from './pages/Auth';
import Dashboard from './pages/Dashboard';
import Editor from './pages/Editor';
import {sample,today} from './data/sample';
import {load,store} from './lib/storage';

export default function App(){
 const [view,setView]=useState<View>('landing');const [list,setList]=useState<Resume[]>(load);
 const [user,setUser]=useState<Row>({name:'Aarav Sharma',email:'aarav@example.com'});
 const [draft,setDraft]=useState<Resume>(sample);const [dirty,setDirty]=useState(false);
 const [tab,setTab]=useState<'edit'|'preview'>('edit');const [toast,setToast]=useState('');const [ask,setAsk]=useState<{text:string;yes:()=>void}|null>(null);
 useEffect(()=>{if(!toast)return;const t=setTimeout(()=>setToast(''),4000);return()=>clearTimeout(t)},[toast]);
 useEffect(()=>{window.scrollTo(0,0)},[view]);
 const persist=(next:Resume[],msg:string)=>{setList(next);try{store(next);setToast(msg)}catch{setToast('Could not save: browser storage is unavailable or full.')}};
 const open=(r:Resume,t:'edit'|'preview'='edit')=>{setDraft(r);setTab(t);setDirty(false);setView('editor')};
 const change=(p:Partial<Resume>)=>{setDraft(d=>({...d,...p}));setDirty(true)};
 const save=()=>{if(!draft.title.trim())return setToast('Add a resume title before saving.');const r={...draft,updated:today()};
  persist(list.some(x=>x.id===r.id)?list.map(x=>x.id===r.id?r:x):[r,...list],'Resume saved');setDraft(r);setDirty(false)};
 const back=()=>dirty?setAsk({text:'Leave without saving your changes?',yes:()=>setView('dashboard')}):setView('dashboard');
 let page:React.ReactNode;
 if(view==='landing')page=<Landing go={setView}/>;
 else if(view==='login'||view==='register')page=<Auth key={view} mode={view} go={setView} onUser={setUser}/>;
 else if(view==='dashboard')page=<Dashboard user={user} list={list} setView={setView} open={open} persist={persist} setAsk={setAsk}/>;
 else page=<Editor draft={draft} dirty={dirty} tab={tab} setTab={setTab} change={change} save={save} back={back}/>;
 return <>{page}
  {toast&&<div role="status" className="noprint fixed inset-x-4 bottom-4 z-20 mx-auto max-w-md rounded-xl border border-brand bg-card p-4 text-sm shadow-xl">{toast}</div>}
  {ask&&<div role="dialog" aria-modal="true" className="fixed inset-0 z-30 grid place-items-center bg-black/50 p-4"><div className="max-w-sm rounded-2xl bg-card p-6"><p>{ask.text}</p><div className="mt-5 flex justify-end gap-2"><Btn kind="ghost" autoFocus onClick={()=>setAsk(null)}>Cancel</Btn><Btn onClick={()=>{ask.yes();setAsk(null)}}>Confirm</Btn></div></div></div>}</>}
