import type {Resume} from '../types/resume';
import {seed} from '../data/sample';

export const load=():Resume[]=>{try{return JSON.parse(localStorage.getItem('draftline')||'null')||seed}catch{return seed}};

export const store=(list:Resume[])=>localStorage.setItem('draftline',JSON.stringify(list));
