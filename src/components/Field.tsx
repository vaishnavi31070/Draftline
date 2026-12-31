export default function Field({label,value,onChange,area,error,type='text'}:{label:string;value:string;onChange:(v:string)=>void;area?:boolean;error?:string;type?:string}){
 const Tag:any=area?'textarea':'input';
 return <label className={`block text-sm font-medium capitalize ${area?'sm:col-span-2':''}`}>{label}
  <Tag type={type} rows={3} value={value} aria-invalid={!!error} onChange={(e:any)=>onChange(e.target.value)} className={`mt-1 w-full rounded-lg border bg-card px-3 py-2 font-normal ${error?'border-red-500':'border-line'}`}/>
  {error&&<span role="alert" className="text-xs normal-case text-red-600">{error}</span>}</label>}
