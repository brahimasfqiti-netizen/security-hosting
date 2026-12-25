'use client';
import {useState} from 'react';
import Link from 'next/link';
export default function Builder({rate}){
 const [gb,setGb]=useState(8);
 return <div className="card text-center">
  <img src="/plans/bag.png" alt="" width="96" height="96" className="mx-auto mb-2 h-24 w-24 object-contain"/>
  <p className="text-neutral-400">Build your Minecraft server</p>
  <p className="my-3 text-7xl font-black text-white">{gb}<span className="text-2xl"> GB</span></p>
  <input type="range" min="2" max="64" value={gb} onChange={e=>setGb(Number(e.target.value))} aria-label="RAM in GB" className="slider"/>
  <div className="mt-4 flex justify-center gap-1" aria-hidden="true">{Array.from({length:16},(_,i)=><i key={i} className={'h-8 w-2 rounded-sm transition-colors '+(i<Math.ceil(gb/4)?'bg-white':'bg-white/10')}/>)}</div>
  <p className="my-5 text-2xl font-bold text-white">${(gb*rate).toFixed(2)} / month</p>
  <Link className="btn" href={'/order/ram:'+gb}>Order this server →</Link>
 </div>;
}
