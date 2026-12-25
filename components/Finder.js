'use client';
import {useState} from 'react';
import Link from 'next/link';
const Q=[['How many players?',[['1-10',4],['10-40',8],['40+',24]]],['Mods or plugins?',[['None',0],['Plugins',4],['Heavy modpack',12]]],['World size?',[['Small',0],['Large',4]]]];
export default function Finder({plans}){
 const [a,setA]=useState([]),step=a.length;
 const need=a.reduce((n,x)=>n+x,0),best=plans.find(p=>parseInt(p.specs.RAM)>=need)||plans[plans.length-1];
 return <div className="card mb-8 flex flex-wrap items-center justify-between gap-4" aria-live="polite">
  <div><h3>{step<Q.length?'Not sure? '+Q[step][0]:`We suggest ${best.name} (${best.specs.RAM})`}</h3><p className="text-sm text-neutral-400">{step<Q.length?`Question ${step+1} of ${Q.length}`:'A guide only. Heavy modpacks may need more.'}</p></div>
  <div className="flex flex-wrap gap-2">{step<Q.length?Q[step][1].map(([l,v])=><button key={l} className="btn-outline" onClick={()=>setA([...a,v])}>{l}</button>):<><Link className="btn" href={'/order/'+best.id}>Order {best.name}</Link><button className="btn-outline" onClick={()=>setA([])}>Again</button></>}</div>
 </div>;
}
