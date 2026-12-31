export type Row=Record<string,string>;
export type Template='classic'|'sidebar'|'banner'|'split';
export type Resume={id:string;title:string;updated:string;template:Template;personal:Row;summary:string;lists:Record<string,Row[]>;hidden:string[]};
export type View='landing'|'login'|'register'|'dashboard'|'editor';
