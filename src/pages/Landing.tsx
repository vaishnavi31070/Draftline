import {useState} from 'react';
import type {Template,View} from '../types/resume';
import Btn from '../components/Btn';
import Logo from '../components/Logo';
import Paper from '../components/Paper';
import Thumb from '../components/Thumb';
import {sample} from '../data/sample';

const TEMPLATES:[Template,string,string][]=[['classic','Classic','Centered serif for formal roles'],['sidebar','Margin','Section labels in a left column'],['banner','Banner','A bold header for product roles'],['split','Split','Dark side column for skills']];
const jump=(id:string)=>document.getElementById(id)?.scrollIntoView({behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'});
export default function Landing({go}:{go:(v:View)=>void}){
 const [big,setBig]=useState<Template|null>(null);
 const toggleTheme=()=>{const d=document.documentElement;const dark=d.dataset.theme?d.dataset.theme==='dark':matchMedia('(prefers-color-scheme: dark)').matches;d.dataset.theme=dark?'light':'dark'};
 const links=['Templates','Features','How it works'].map(l=><button key={l} className="text-sm font-medium text-mute hover:text-ink" onClick={()=>jump(l)}>{l}</button>);
 const create=<Btn className="!px-6 !py-3" onClick={()=>go('register')}>Create resume</Btn>;
 return <div>
  <nav className="sticky z-10 border-b border-line bg-bg" style={{top:'env(safe-area-inset-top,0px)'}}><div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-5 py-4"><Logo go={()=>jump('top')}/><div className="order-last flex w-full gap-6 md:order-none md:w-auto">{links}</div><div className="flex gap-2"><Btn kind="ghost" onClick={()=>go('login')}>Log in</Btn><Btn onClick={()=>go('register')}>Create resume</Btn></div></div></nav>
  <div className="mx-auto max-w-6xl px-5">
   <header id="top" className="grid scroll-mt-32 items-center gap-12 py-16 lg:grid-cols-2">
    <div><h1 className="font-display text-5xl font-extrabold leading-[1.05] tracking-tight sm:text-7xl">Your experience, set on one clear page.</h1><p className="mt-6 max-w-md text-lg text-mute">Write once, switch between four layouts, and save a clean PDF.</p><div className="mt-8 flex flex-wrap gap-3">{create}<Btn kind="ghost" className="!px-6 !py-3" onClick={()=>jump('Templates')}>Browse templates</Btn></div></div>
    <div className="rounded-3xl bg-brand/10 p-4 sm:p-8"><Paper r={sample}/></div></header>
   <section id="Templates" className="scroll-mt-32 py-14"><h2 className="font-display text-4xl font-extrabold">Four layouts to choose from</h2><p className="mt-2 text-mute">Select one to read it at full size.</p>
    <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">{TEMPLATES.map(([t,n,d])=><button key={t} onClick={()=>setBig(t)} className="rounded-2xl border border-line bg-card p-3 text-left transition hover:-translate-y-1 hover:shadow-xl"><Thumb r={{...sample,template:t}}/><b className="mt-3 block">{n}</b><span className="text-sm text-mute">{d}</span></button>)}</div></section>
   <section id="Features" className="grid scroll-mt-32 gap-8 border-t border-line py-14 md:grid-cols-3">{[['Live preview','Every keystroke appears on the page beside your form.'],['Switch layouts','Change the template at any time without retyping.'],['Versions for each job','Duplicate a resume and tailor it to the role.']].map(([h,p])=><div key={h}><h3 className="font-display text-xl">{h}</h3><p className="mt-2 text-mute">{p}</p></div>)}</section>
   <section id="How it works" className="scroll-mt-32 rounded-3xl bg-card p-8"><h2 className="font-display text-3xl">How it works</h2><ol className="mt-5 grid list-inside list-decimal gap-4 md:grid-cols-3"><li>Create an account</li><li>Fill in your details and pick a template</li><li>Preview and save as PDF</li></ol></section>
   <section className="my-16 flex flex-wrap items-center justify-between gap-6 rounded-3xl bg-gradient-to-br from-slate-950 to-teal-900 p-10 text-white shadow-2xl"><div><h2 className="font-display text-4xl font-extrabold">Start your next draft today.</h2><p className="mt-2 text-slate-200">Begin with a blank page or a sample resume.</p></div><div className="flex flex-wrap gap-3"><Btn className="!bg-white !text-slate-900" onClick={()=>go('register')}>Create resume</Btn><Btn kind="ghost" className="!bg-transparent !text-white" onClick={()=>go('dashboard')}>Open dashboard</Btn></div></section>
   <footer className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-8 text-sm text-mute"><div><Logo go={()=>jump('top')}/><p>Resume writing with a live preview.</p></div><div className="flex flex-wrap gap-6">{links}<button onClick={toggleTheme}>Light / dark mode</button></div><p>© 2026 Draftline</p></footer></div>
  {big&&<div role="dialog" aria-modal="true" aria-label="Template preview" onKeyDown={e=>e.key==='Escape'&&setBig(null)} className="fixed inset-0 z-30 overflow-auto bg-black/60 p-4"><div className="mx-auto max-w-2xl"><div className="mb-3 flex justify-end gap-2"><Btn autoFocus kind="ghost" onClick={()=>setBig(null)}>Close</Btn><Btn onClick={()=>go('register')}>Create resume</Btn></div><Paper r={{...sample,template:big}}/></div></div>}</div>}
