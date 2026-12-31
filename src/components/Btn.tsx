import type {Row} from '../types/resume';

export default function Btn({kind='primary',className='',...p}:any){
 const k:Row={primary:'bg-brand text-on shadow-sm hover:brightness-110',ghost:'border border-line bg-card hover:border-brand',danger:'text-red-600 hover:bg-red-500/10'};
 return <button type="button" className={`rounded-lg px-4 py-2 text-sm font-semibold transition active:scale-95 ${k[kind]} ${className}`} {...p}/>}
