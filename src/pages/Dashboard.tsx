import {supabase} from '../lib/supabase';
import {useState} from 'react';
import type {Resume,Row,View} from '../types/resume';
import Btn from '../components/Btn';
import Logo from '../components/Logo';
import Field from '../components/Field';
import Thumb from '../components/Thumb';
import {blank,uid,today} from '../data/sample';

type Props={user:Row;list:Resume[];setView:(v:View)=>void;open:(r:Resume,t?:'edit'|'preview')=>void;persist:(l:Resume[],m:string)=>void;setAsk:(a:{text:string;yes:()=>void})=>void};

export default function Dashboard({user,list,setView,open,persist,setAsk}:Props){
 const [q,setQ]=useState('');
 const found=list.filter(r=>r.title.toLowerCase().includes(q.toLowerCase()));
 return <div className="md:flex">
  <aside className="flex flex-wrap items-center gap-3 border-line bg-card p-5 md:min-h-screen md:w-60 md:flex-col md:items-stretch md:border-r">
   <Logo go={()=>setView('landing')}/><Btn kind="ghost" aria-current="page">My resumes</Btn><Btn onClick={()=>open(blank())}>New resume</Btn>
   <div className="ml-auto text-sm md:ml-0 md:mt-auto"><b>{user.name}</b><p className="text-mute">{user.email}</p><button className="text-brand" onClick={()=>supabase.auth.signOut()}>Log out</button></div></aside>
  <main className="flex-1 p-5 md:p-10"><h1 className="font-display text-3xl">Welcome, {user.name.split(' ')[0]}</h1>
   <div className="my-6 max-w-sm"><Field label="Search resumes" type="search" value={q} onChange={setQ}/></div>
   {!found.length?<div className="rounded-2xl border border-dashed border-line p-12 text-center"><p className="mb-4">{q?'No resume title matches your search.':'You have no resumes yet.'}</p><Btn onClick={()=>q?setQ(''):open(blank())}>{q?'Clear search':'Create your first resume'}</Btn></div>:
   <ul className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3">{found.map(r=><li key={r.id} className="rounded-2xl border border-line bg-card p-3 transition hover:shadow-lg">
    <Thumb r={r}/><h2 className="mt-3 font-semibold">{r.title}</h2><p className="text-sm text-mute">Updated {r.updated}</p>
    <div className="mt-2 flex flex-wrap gap-1"><Btn onClick={()=>open(r)}>Edit</Btn><Btn kind="ghost" onClick={()=>open(r,'preview')}>Preview</Btn>
     <Btn kind="ghost" onClick={()=>persist([{...r,id:uid(),title:r.title+' (copy)',updated:today()},...list],'Resume duplicated')}>Duplicate</Btn>
     <Btn kind="danger" onClick={()=>setAsk({text:`Delete “${r.title}”? This can’t be undone.`,yes:()=>persist(list.filter(x=>x.id!==r.id),'Resume deleted')})}>Delete</Btn></div></li>)}</ul>}</main></div>}
