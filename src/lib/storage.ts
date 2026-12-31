import type {Resume} from '../types/resume';
import {supabase} from './supabase';

export async function load():Promise<Resume[]>{
  const {data,error}=await supabase.from('resumes').select('data').order('updated_at',{ascending:false});
  if(error)throw error;
  return data.map(row=>row.data as Resume);
}

/** Writes only what differs between the old and new list. */
export async function sync(prev:Resume[],next:Resume[],userId:string){
  const changed=next.filter(r=>!prev.includes(r));
  const removed=prev.filter(r=>!next.some(n=>n.id===r.id)).map(r=>r.id);
  if(changed.length){
    const {error}=await supabase.from('resumes').upsert(changed.map(r=>({id:r.id,user_id:userId,data:r,updated_at:new Date().toISOString()})));
    if(error)throw error;
  }
  if(removed.length){
    const {error}=await supabase.from('resumes').delete().in('id',removed);
    if(error)throw error;
  }
}
