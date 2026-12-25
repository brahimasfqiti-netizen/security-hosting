import {db} from '@/lib/db';
import {getServices,getTlds} from '@/lib/catalog';
import {Page} from '@/components/ui';
export const dynamic='force-dynamic';
export const metadata={title:'Admin',robots:{index:false}};
const Price=({id,label,value})=><label className="flex items-center justify-between gap-3">{label}<input name={id} type="number" min="0.01" max="100000" step="0.01" required defaultValue={value} className="!w-28"/></label>;
export default async function Admin({searchParams}){
 const {saved}=await searchParams;
 const rows=t=>db().prepare(`SELECT * FROM ${t} ORDER BY created DESC LIMIT 100`).all();
 const orders=rows('orders'),tickets=rows('tickets');
 const sum=db().prepare("SELECT COUNT(*) n,COALESCE(SUM(price),0) total FROM orders WHERE status='paid'").get();
 const stats=[['$'+sum.total,'Received'],[sum.n,'Paid orders'],[orders.filter(o=>o.status==='pending payment').length,'Recent unpaid'],[tickets.filter(t=>t.status==='open').length,'Recent open tickets']];
 return <Page title="Control Panel" text="Prices, servers, orders and support in one place.">
  {saved&&<p role="status" className="card mb-6 text-gold">Changes saved.</p>}
  <div className="grid4">{stats.map(([v,l])=><div key={l} className="card text-center"><p className="gold-text text-3xl">{v}</p><p>{l}</p></div>)}</div>
  <nav className="mt-8 flex flex-wrap gap-3">{['Prices','Orders','Tickets'].map(x=><a key={x} href={'#'+x.toLowerCase()} className="btn-outline">{x}</a>)}</nav>
  <h2 id="prices">Prices</h2><p className="mb-4">US dollars, per month (domains per year). New prices apply to new orders only.</p>
  <div className="grid3">{[...Object.values(getServices()).map(s=>[s.title,s.plans.map(p=>[p.id,p.name,p.price])])].map(([title,list])=>
   <form key={title} method="post" action="/admin/actions" className="card space-y-3"><h3>{title}</h3>{list.map(([id,label,value])=><Price key={id} id={id} label={label} value={value}/>)}<button className="btn w-full">Save prices</button></form>)}</div>
  <h2 id="orders">Orders</h2>{orders.map(o=><div key={o.id} className="card mb-2 break-words"><b className="text-white">{o.title}, ${o.price}, {o.status}</b><p>{o.name}, {o.email}, {o.created}</p><p>{o.notes}</p><p className="text-xs">{o.id}</p>
   {o.status==='pending payment'&&<form method="post" action="/admin/actions"><button name="cancel" value={o.id} className="btn-outline mt-2">Cancel order</button></form>}</div>)}
  <h2 id="tickets">Tickets</h2>{tickets.map(t=><div key={t.id} className="card mb-2 break-words"><b className="text-white">{t.subject} ({t.status})</b><p><a className="underline" href={'mailto:'+t.email}>{t.email}</a></p><p>{t.message}</p>
   {t.status==='open'&&<form method="post" action="/admin/actions"><button name="close" value={t.id} className="btn-outline mt-2">Close ticket</button></form>}</div>)}
 </Page>;
}
