import {useState} from 'react';
import type React from 'react';
import type {Row,View} from '../types/resume';
import Btn from '../components/Btn';
import Logo from '../components/Logo';
import Field from '../components/Field';

export default function Auth({mode,go,onUser}:{mode:'login'|'register';go:(v:View)=>void;onUser:(u:Row)=>void}){
 const [f,setF]=useState<Row>({name:'',email:'',password:''});const [err,setErr]=useState<Row>({});const [show,setShow]=useState(false);const [busy,setBusy]=useState(false);
 const submit=(e:React.FormEvent)=>{e.preventDefault();const x:Row={};
  if(mode==='register'&&f.name.trim().length<2)x.name='Enter your full name';
  if(!/^\S+@\S+\.\S+$/.test(f.email))x.email='Enter an email like name@example.com';
  if(f.password.length<8)x.password='Use at least 8 characters';
  setErr(x);if(Object.keys(x).length)return;setBusy(true);
  setTimeout(()=>{onUser({name:f.name||f.email.split('@')[0],email:f.email});go('dashboard')},700)};
 const set=(k:string)=>(v:string)=>setF({...f,[k]:v});
 return <main className="grid min-h-screen place-items-center p-5"><form noValidate onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl border border-line bg-card p-8 shadow-xl">
  <Logo go={()=>go('landing')}/><h1 className="font-display text-2xl">{mode==='login'?'Welcome back':'Create your account'}</h1>
  <p className="text-sm text-mute">Demo sign-in: no account is created. Use a made-up password.</p>
  {mode==='register'&&<Field label="Name" value={f.name} onChange={set('name')} error={err.name}/>}
  <Field label="Email" type="email" value={f.email} onChange={set('email')} error={err.email}/>
  <Field label="Password" type={show?'text':'password'} value={f.password} onChange={set('password')} error={err.password}/>
  <button type="button" aria-pressed={show} className="text-sm text-brand" onClick={()=>setShow(!show)}>{show?'Hide password':'Show password'}</button>
  <Btn type="submit" disabled={busy} className="w-full">{busy?'Please wait…':mode==='login'?'Log in':'Create account'}</Btn>
  <button type="button" className="text-sm text-brand" onClick={()=>go(mode==='login'?'register':'login')}>{mode==='login'?'New here? Create an account':'Have an account? Log in'}</button></form></main>}
