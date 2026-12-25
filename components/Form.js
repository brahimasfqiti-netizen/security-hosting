'use client';
import {useState} from 'react';
export default function Form({action,fields=[],hidden={},button}){
 const [msg,setMsg]=useState(''),[busy,setBusy]=useState(false);
 async function send(e){
  e.preventDefault();setBusy(true);setMsg('');
  const form=e.currentTarget;
  try{
   const r=await fetch('/api/'+action,{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify({...hidden,...Object.fromEntries(new FormData(form))})});
   const j=await r.json();
   if(j.url)return location.assign(j.url);
   setMsg(j.message);if(r.ok)form.reset();
  }catch{setMsg('Could not reach the server. Try again.')}
  setBusy(false);
 }
 return <form onSubmit={send} className="space-y-3">
  {fields.map(([n,l,t='text',v])=><label key={n} className="block text-sm">{l}{t==='area'?<textarea name={n} rows="4"/>:<input name={n} type={t} defaultValue={v} required={!l.includes('optional')}/>}</label>)}
  <button className="btn" disabled={busy}>{busy?'Working…':button}</button>
  <p role="status">{msg}</p>
 </form>;
}
