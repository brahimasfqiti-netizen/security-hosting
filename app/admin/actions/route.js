// Protected by middleware.js (/admin/*).
import {db} from '@/lib/db';
import {getServices,getTlds} from '@/lib/catalog';
export async function POST(req){
 const origin=req.headers.get('origin');
 if(!origin||new URL(origin).host!==req.headers.get('host'))return new Response('Invalid origin',{status:403});
 const f=await req.formData();
 if(f.get('cancel'))db().prepare("UPDATE orders SET status='cancelled' WHERE id=? AND status='pending payment'").run(String(f.get('cancel')));
 else if(f.get('close'))db().prepare("UPDATE tickets SET status='closed' WHERE id=?").run(Number(f.get('close')));
 else{
  const ids=new Set([...Object.values(getServices()).flatMap(s=>s.plans.map(p=>p.id)),...Object.keys(getTlds()).map(t=>'tld:'+t)]);
  const save=db().prepare('INSERT INTO prices VALUES(?,?) ON CONFLICT(id) DO UPDATE SET price=excluded.price');
  for(const [id,v] of f){const n=Number(v);if(ids.has(id)&&n>=0.01&&n<=100000)save.run(id,n)}
 }
 return new Response(null,{status:303,headers:{Location:'/admin?saved=1'}});
}
