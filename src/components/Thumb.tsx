import type {Resume} from '../types/resume';
import Paper from './Paper';

const Thumb=({r}:{r:Resume})=><div aria-hidden className="h-52 overflow-hidden rounded-lg bg-slate-200 px-4 pt-4"><div style={{width:600,zoom:.38}} className="mx-auto"><Paper r={r}/></div></div>;
export default Thumb;
