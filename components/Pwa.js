'use client';
import {useEffect,useState} from 'react';
export default function Pwa(){
 const [prompt,setPrompt]=useState(null);
 useEffect(()=>{
  if(process.env.NODE_ENV==='production')navigator.serviceWorker?.register('/sw.js').catch(()=>{});
  const save=e=>{e.preventDefault();setPrompt(e)};
  addEventListener('beforeinstallprompt',save);
  return ()=>removeEventListener('beforeinstallprompt',save);
 },[]);
 return prompt&&<button className="btn mt-4 block" onClick={async()=>{await prompt.prompt();setPrompt(null)}}>Install app</button>;
}
