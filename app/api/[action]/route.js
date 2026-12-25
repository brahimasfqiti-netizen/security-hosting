import {randomUUID,randomBytes,scryptSync,timingSafeEqual} from 'node:crypto';
import {db,user,login,logout} from '@/lib/db';
import {findPlan} from '@/lib/catalog';
import {PROMO} from '@/lib/plans';
const hits=new Map();
const out=(o,status=200)=>Response.json(o,{status});
const fail=(m,s=400)=>out({message:m},s);
const pw=(p,salt=randomBytes(16).toString('hex'))=>salt+':'+scryptSync(p,salt,64).toString('hex');
const ok=(p,s)=>timingSafeEqual(Buffer.from(pw(p,s.split(':')[0])),Buffer.from(s));
export async function POST(req,{params}){
 const {action}=await params;
 if(!req.headers.get('content-type')?.startsWith('application/json'))return fail('Invalid request.',415);
 const ip=req.headers.get('x-forwarded-for')||'local',now=Date.now();
 const h=(hits.get(ip)||[]).filter(t=>now-t<60000);
 if(h.length>=20)return fail('Too many requests. Try again in a minute.',429);
 hits.set(ip,[...h,now]);
 const b=await req.json().catch(()=>null)||{};
 // Nothing saved on Vercel would survive, so do not accept orders or accounts there.
 if(process.env.VERCEL&&action!=='logout')return fail('Online ordering is not open yet. Please contact us on Discord: discord.gg/rKfE2EHKs',503);
 const s=(k,max=200)=>String(b[k]??'').trim().slice(0,max);
 const email=s('email').toLowerCase(),name=s('name',80),pass=String(b.password??'');
 const validEmail=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email),validPass=pass.length>=10&&pass.length<=128;
 const u=await user(),q=x=>db().prepare(x);
 if(action==='register'){
  if(!name||!validEmail||!validPass)return fail('Enter a name, a valid email and a password of 10 to 128 characters.');
  if(q('SELECT 1 FROM users WHERE email=?').get(email))return fail('That email is already registered. Log in instead.');
  await login(q('INSERT INTO users(name,email,pass) VALUES(?,?,?)').run(name,email,pw(pass)).lastInsertRowid);
  return out({url:'/client'});
 }
 if(action==='login'){
  const f=q('SELECT * FROM users WHERE email=?').get(email);
  if(!f||pass.length>128||!ok(pass,f.pass))return fail('Email or password is incorrect.',401);
  await login(f.id);return out({url:'/client'});
 }
 if(action==='logout'){await logout();return out({url:'/client'})}
 if(action==='review'){
  const stars=Number(b.stars);
  if(!u||!q("SELECT 1 FROM orders WHERE user_id=? AND status='paid'").get(u.id))return fail('Only customers with a paid order can write a review.',403);
  if(!Number.isInteger(stars)||stars<1||stars>5||s('text',600).length<5)return fail('Choose 1 to 5 stars and write a few words.');
  q('INSERT OR REPLACE INTO reviews(user_id,stars,text) VALUES(?,?,?)').run(u.id,stars,s('text',600));
  return out({message:'Thank you for your review.'});
 }
 if(action==='order'){
  const p=findPlan(s('plan',100));
  if(!p||!name||!validEmail)return fail('Enter your name and a valid email.');
  const id=randomUUID(),code=s('code',20).toUpperCase();
  if(code&&(code!==PROMO.code||p.price<PROMO.min))return fail('That code is not valid for this plan.');
  const price=code?Math.round(p.price*(100-PROMO.percent))/100:p.price;
  q('INSERT INTO orders(id,user_id,plan,title,price,name,email,notes) VALUES(?,?,?,?,?,?,?,?)').run(id,u?.id??null,p.id,p.name,price,name,email,s('notes',1000));
  return out({url:'/confirmation/'+id});
 }
 if(action==='ticket'){
  if(!validEmail||!s('subject')||s('message',3000).length<10)return fail('Add an email, a subject and at least 10 characters of detail.');
  q('INSERT INTO tickets(user_id,email,subject,message) VALUES(?,?,?,?)').run(u?.id??null,email,s('subject'),s('message',3000));
  return out({message:'Ticket created. We will reply by email.'});
 }
 if(action==='settings'){
  if(!u)return fail('Log in first.',401);
  if(u.email==='tester')return fail('The test account cannot be changed.',403);
  if(!name||!ok(String(b.current??'').slice(0,128),u.pass))return fail('Enter your name and current password.');
  if(pass&&!validPass)return fail('New password needs 10 to 128 characters.');
  q('UPDATE users SET name=?,pass=? WHERE id=?').run(name,pass?pw(pass):u.pass,u.id);
  if(pass){q('DELETE FROM sessions WHERE user_id=?').run(u.id);await login(u.id)}
  return out({message:'Settings saved.'});
 }
 if(action==='pay'){
  const o=q("SELECT * FROM orders WHERE id=? AND status='pending payment'").get(s('order',40));
  const {STRIPE_SECRET_KEY:key,APP_URL:base}=process.env;
  if(!o||!key||!base)return fail('Online payment is not available for this order.');
  const r=await fetch('https://api.stripe.com/v1/checkout/sessions',{method:'POST',headers:{Authorization:'Bearer '+key},body:new URLSearchParams({mode:'payment',client_reference_id:o.id,customer_email:o.email,success_url:`${base}/confirmation/${o.id}`,cancel_url:`${base}/confirmation/${o.id}`,'line_items[0][quantity]':'1','line_items[0][price_data][currency]':'usd','line_items[0][price_data][unit_amount]':String(Math.round(o.price*100)),'line_items[0][price_data][product_data][name]':'SECURITY HOST '+o.title})});
  const j=await r.json();
  return r.ok?out({url:j.url}):fail('The payment provider rejected the request. Try again later.',502);
 }
 return fail('Not found.',404);
}
