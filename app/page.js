import Link from 'next/link';
import {getServices} from '@/lib/catalog';
import {RATE} from '@/lib/plans';
import {Plan,money} from '@/components/ui';
import Builder from '@/components/Builder';
import Finder from '@/components/Finder';
import Rate from '@/components/Rate';
export const dynamic='force-dynamic';
// Our own icons for each game.
const art={minecraft:'/art/minecraft.jpg',rust:'/art/rust.jpg'};
const icons={minecraft:<img src="/plans/diamond.png" alt="" width="56" height="56"/>,fivem:<img src="/plans/fivem.png" alt="" width="56" height="56" className="rounded-xl"/>,rust:<img src="/plans/rust.png" alt="" width="56" height="56" className="rounded-xl"/>};
const about={minecraft:'Java servers with plugins and modpacks.',fivem:'High performance hosting for your RP server.',rust:'Built for big bases and busy wipes.'};
export default function Home(){
 const s=getServices();
 return <>
  <section className="hero">
   <div className="waves" aria-hidden="true"/>
   <div className="wrap relative grid items-center gap-10 py-20 md:grid-cols-[3fr_2fr]">
    <div className="rise"><h1 className="!text-5xl md:!text-7xl">Host your server<br/>with <span className="accent">Security</span> Host</h1>
     <p className="mt-6 max-w-lg text-lg text-neutral-400">Minecraft, FiveM, Rust and Discord bot hosting at clear monthly prices, with NVMe storage and DDoS protection.</p>
     <div className="mt-8 flex flex-wrap gap-3"><a className="btn" href="#games">View Plans →</a><a className="btn-outline" href="#features">Explore Features</a></div></div>
    <div className="ring" aria-hidden="true"><i/><i/><i/><i/>
     <img src="/logo.png" alt="" width="512" height="512"/>
    </div>
   </div>
  </section>
  <div className="wrap">
   <section id="games" className="pt-16 text-center">
    <p className="accent text-sm font-bold tracking-[.2em]">GAME SERVER PLANS</p>
    <h2 className="!mb-3 !mt-2 !text-4xl">Powerful plans for every game.</h2>
    <p className="text-neutral-400">All plans include DDoS protection and ticket support.</p>
    <div className="mt-8 grid gap-4 text-left md:grid-cols-3">{['minecraft','fivem','rust'].filter(k=>s[k]).map(k=>{const p=s[k].plans[0];return <article key={k} className="card flex flex-col">
     <div className="thumb" aria-hidden="true">{art[k]?<div style={{backgroundImage:`url(${art[k]})`}}/>:<div className="fm"><img src="/plans/fivem.png" alt=""/></div>}</div>
     <div className="flex items-center gap-4">{icons[k]}<div><h3 className="text-xl">{s[k].title}</h3><p className="text-sm text-neutral-400">{about[k]}</p></div></div>
     <p className="mt-4 text-3xl font-extrabold text-white">From {money(p.price)}<span className="text-base font-normal text-neutral-400"> /mo</span></p>
     <ul className="my-4 grid grow grid-cols-2 gap-2 text-sm">{Object.entries(p.specs).map(([a,v])=><li key={a}>▣ {v} {a}</li>)}</ul>
     <Link className="btn-outline text-center" href={'/'+k}>Choose {s[k].title} Plan</Link>
    </article>})}</div>
   </section>
   <section id="features"><h2>Features</h2><div className="grid gap-4 md:grid-cols-3">{[['⚡','NVMe storage','Fast loading for worlds and resources.'],['🛡️','DDoS protection','Help against attack traffic.'],['🎫','Ticket support','Open a ticket or reach us on Discord.']].map(([i,a,b])=><div key={a} className="card"><p className="text-3xl">{i}</p><h3 className="mt-2 text-lg">{a}</h3><p className="mt-1 text-neutral-400">{b}</p></div>)}</div></section>
   <h2>Minecraft plans</h2><Finder plans={s.minecraft.plans}/>
   <div className="plans">{s.minecraft.plans.map(p=><Plan key={p.id} plan={p} perks={s.minecraft.perks}/>)}</div>
   <Rate/>
   <h2>Build your own size</h2><div className="mx-auto max-w-xl"><Builder rate={RATE}/></div>
  </div>
 </>;
}
