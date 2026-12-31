import {useState} from 'react';
import type React from 'react';
import {Link,useNavigate} from 'react-router-dom';
import Btn from '../components/Btn';
import Field from '../components/Field';
import {supabase} from '../lib/supabase';

export default function Password({mode,signedIn}:{mode:'forgot'|'reset';signedIn:boolean}){
  const navigate=useNavigate();
  const [value,setValue]=useState('');
  const [msg,setMsg]=useState('');
  const [busy,setBusy]=useState(false);
  const forgot=mode==='forgot';

  const submit=async(e:React.FormEvent)=>{
    e.preventDefault();
    if(forgot&&!/^\S+@\S+\.\S+$/.test(value))return setMsg('Enter a valid email address.');
    if(!forgot&&value.length<8)return setMsg('Use at least 8 characters.');
    setBusy(true);setMsg('');
    const {error}=forgot
      ?await supabase.auth.resetPasswordForEmail(value,{redirectTo:`${location.origin}/reset-password`})
      :await supabase.auth.updateUser({password:value});
    setBusy(false);
    if(error)return setMsg(error.message);
    if(forgot)setMsg('If an account exists for that email, a reset link is on its way.');
    else navigate('/dashboard',{replace:true});
  };

  return <main className="grid min-h-screen place-items-center p-5">
    <form noValidate onSubmit={submit} className="w-full max-w-sm space-y-4 rounded-2xl border border-line bg-card p-8 shadow-xl">
      <h1 className="font-display text-2xl">{forgot?'Reset your password':'Choose a new password'}</h1>
      {!forgot&&!signedIn?<p>This link is invalid or has expired. <Link className="text-brand" to="/forgot-password">Request a new one</Link></p>:<>
        <Field label={forgot?'Email':'New password'} type={forgot?'email':'password'} value={value} onChange={setValue}/>
        {msg&&<p role="status" className="text-sm">{msg}</p>}
        <Btn type="submit" disabled={busy} className="w-full">{busy?'Please wait…':forgot?'Send reset link':'Save password'}</Btn></>}
      {forgot&&<Link className="block text-sm text-brand" to="/login">Back to log in</Link>}
    </form>
  </main>;
}