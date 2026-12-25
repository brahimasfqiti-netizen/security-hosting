'use client';
import {useEffect,useState} from 'react';
// Preview only: nothing here talks to a real server.
export default function DemoPanel(){
 const [on,setOn]=useState(true),[tab,setTab]=useState('Console'),[n,setN]=useState(0),[log,setLog]=useState(['[Demo] Starting Minecraft server','[Demo] Done! Type help for commands']);
 useEffect(()=>{const t=setInterval(()=>setN(x=>x+1),1500);return ()=>clearInterval(t)},[]);
 const add=(...l)=>setLog(x=>[...x,...l].slice(-60));
 const power=a=>{setOn(a!=='Stop');add(`[Demo] ${a} requested`,a==='Stop'?'[Demo] Server stopped':'[Demo] Server is online')};
 function send(e){e.preventDefault();const c=e.currentTarget.cmd.value.trim();if(!c)return;add('> '+c,!on?'[Demo] Server is offline':c==='help'?'[Demo] Commands: help, list, say <text>':c==='list'?'[Demo] 3 players: Steve_demo, Alex_demo, Tester':c.startsWith('say ')?'[Server] '+c.slice(4):'[Demo] Unknown command');e.currentTarget.reset()}
 const stats=[['CPU',on?18+(n*7)%23:0,'%'],['Memory',on?(2.1+(n%5)/10).toFixed(1):0,' / 6 GB'],['Disk',8.4,' / 50 GB'],['Players',on?3:0,' / 60']];
 return <div className="space-y-5">
  <p className="card text-gold">Demo preview with made-up data. This is not a real server.</p>
  <div className="flex flex-wrap items-center gap-3"><span className={'mr-auto font-bold '+(on?'text-emerald-400':'text-red-400')}>● {on?'Online':'Offline'} <code className="text-silver">demo.invalid:25565</code></span>{['Start','Restart','Stop'].map(a=><button key={a} className={a==='Start'?'btn':'btn-outline'} onClick={()=>power(a)}>{a}</button>)}</div>
  <div className="grid4">{stats.map(([l,v,u])=><div key={l} className="card !p-4"><p className="text-sm">{l}</p><p className="text-2xl text-white">{v}{u}</p></div>)}</div>
  <div className="flex gap-3">{['Console','Files','Settings'].map(t=><button key={t} className={tab===t?'btn':'btn-outline'} onClick={()=>setTab(t)}>{t}</button>)}</div>
  {tab==='Console'&&<div className="rounded border border-gold/30 bg-black p-4 font-mono text-sm"><div className="h-64 overflow-auto" aria-live="polite">{log.map((l,i)=><p key={i}>{l}</p>)}</div><form onSubmit={send} className="mt-3 flex gap-2"><input name="cmd" placeholder="Type a command, e.g. list" aria-label="Command"/><button className="btn">Send</button></form></div>}
  {tab==='Files'&&<ul className="card space-y-2">{['plugins/','world/','logs/','server.properties','server.jar','whitelist.json'].map(f=><li key={f} className="border-b border-white/10 pb-2 font-mono">{f}</li>)}</ul>}
  {tab==='Settings'&&<dl className="card grid grid-cols-2 gap-3"><dt>Server name</dt><dd>Demo Server</dd><dt>Software</dt><dd>Paper</dd><dt>Location</dt><dd>Germany</dd></dl>}
 </div>;
}
