import type {Resume} from '../types/resume';
export const PERSONAL=['name','email','phone','location','linkedin','portfolio'];
export const SECTIONS:Record<string,string[]>={
 Education:['degree','school','years','score'],
 'Work experience':['role','company','dates','details'],
 Skills:['category','skills'],
 Projects:['name','technologies','url','description'],
 Certifications:['name','issuer','year'],
 Achievements:['achievement'],
 Languages:['language','level']};
export const uid=()=>Math.random().toString(36).slice(2,9);
export const today=()=>new Date().toISOString().slice(0,10);
export const sample:Resume={id:'a1',title:'Frontend developer',updated:'2026-12-28',template:'classic',hidden:[],
 personal:{name:'Aarav Sharma',email:'aarav@example.com',phone:'+91 98765 43210',location:'Bengaluru, India',linkedin:'linkedin.com/in/aarav-example',portfolio:'aarav.example.com'},
 summary:'Frontend developer who builds fast, accessible interfaces. Comfortable owning features from design handoff to release.',
 lists:{Education:[{degree:'B.Tech, Computer Engineering',school:'Sample Institute of Technology',years:'2021 – 2025',score:'CGPA 8.7'}],
 'Work experience':[{role:'Software engineering intern',company:'Northwind Labs',dates:'Jan – Jun 2025',details:'Rebuilt the onboarding flow in React, cutting drop-off by 18%.\nAdded 40 component tests.'}],
 Skills:[{category:'Technical',skills:'React, TypeScript, Tailwind CSS, Node.js'},{category:'Soft',skills:'Communication, mentoring, planning'}],
 Projects:[{name:'StudySync',technologies:'React, Firebase',url:'github.com/example/studysync',description:'Shared study planner used by 300 students.'}],
 Certifications:[{name:'Cloud Practitioner',issuer:'AWS',year:'2025'}],
 Achievements:[{achievement:'Finalist, college hackathon 2024'}],
 Languages:[{language:'English',level:'Fluent'},{language:'Hindi',level:'Native'}]}};
export const blank=():Resume=>({id:uid(),title:'Untitled resume',updated:today(),template:'classic',personal:{},summary:'',hidden:[],lists:Object.fromEntries(Object.keys(SECTIONS).map(k=>[k,[]]))});
export const seed:Resume[]=[sample,{...sample,id:'b2',title:'Product engineer',template:'sidebar',updated:'2026-12-14'}];
