import {createHmac,timingSafeEqual} from 'node:crypto';
import {db} from '@/lib/db';
export async function POST(req){
 const raw=await req.text(),secret=process.env.STRIPE_WEBHOOK_SECRET;
 const parts=(req.headers.get('stripe-signature')||'').split(',').map(x=>x.split('='));
 const t=parts.find(x=>x[0]==='t')?.[1];
 if(!secret||!t||Math.abs(Date.now()/1000-t)>300)return new Response('rejected',{status:400});
 const want=createHmac('sha256',secret).update(`${t}.${raw}`).digest('hex');
 if(!parts.some(([k,v])=>k==='v1'&&v?.length===64&&timingSafeEqual(Buffer.from(v),Buffer.from(want))))return new Response('rejected',{status:400});
 const e=JSON.parse(raw),s=e.data.object;
 if(['checkout.session.completed','checkout.session.async_payment_succeeded'].includes(e.type)&&s.payment_status==='paid'&&s.currency==='usd')
  db().prepare("UPDATE orders SET status='paid' WHERE id=? AND ROUND(price*100)=?").run(s.client_reference_id,s.amount_total);
 return Response.json({received:true});
}
