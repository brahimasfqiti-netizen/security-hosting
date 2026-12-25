import Link from 'next/link';
import {user,db} from '@/lib/db';
import {Page} from '@/components/ui';
import Form from '@/components/Form';
export const metadata={title:'Client Area',robots:{index:false}};
export default async function Client(){
 const u=await user();
 if(!u)return (
  <Page title="Client Area" text="Log in or create an account.">
   <div className="grid gap-6 md:grid-cols-2">
    <div className="card"><h3 className="mb-4">Login</h3><Form action="login" button="Log in" fields={[['email','Email or username'],['password','Password','password']]}/></div>
    <div className="card"><h3 className="mb-4">Register</h3><Form action="register" button="Create account" fields={[['name','Name'],['email','Email','email'],['password','Password (10+ characters)','password']]}/></div>
   </div>
  </Page>
 );
 const all=t=>db().prepare('SELECT * FROM '+t+' WHERE user_id=? ORDER BY created DESC').all(u.id);
 const orders=all('orders');
 const paid=orders.filter(o=>o.status==='paid');
 const list=(title,rows,line)=>(
  <section id={title.split(' ')[0].toLowerCase()}>
   <h2>{title}</h2>
   {rows.length ? rows.map(r=>(<div key={r.id} className="card mb-2">{line(r)}</div>)) : <p>Nothing here yet.</p>}
  </section>
 );
 const order=o=>(
  <Link href={'/confirmation/'+o.id}>{o.title}, ${o.price}, {o.status}, {o.created.slice(0,10)}</Link>
 );
 return (
  <Page title="Dashboard" text={'Signed in as '+u.email}>
   <div className="flex flex-wrap gap-4">
    {['Active','Orders','Invoices','Support','Account'].map(x=>(
     <a key={x} href={'#'+x.toLowerCase()} className="card !py-2">{x}</a>
    ))}
    <Form action="logout" button="Log out"/>
   </div>
   {list('Active services',paid,order)}
   {list('Orders',orders,order)}
   {list('Invoices',orders,o=>(
    <Link href={'/confirmation/'+o.id}>INV-{o.id.slice(0,8)}: ${o.price}, {o.status==='paid'?'paid':'unpaid'}</Link>
   ))}
   {list('Support tickets',all('tickets'),t=>(
    <p>#{t.id} {t.subject} ({t.status})</p>
   ))}
   <Link className="btn mt-3" href="/support">Open a ticket</Link>
   <section id="account">
    <h2>Account settings</h2>
    <div className="card max-w-lg">
     <Form action="settings" button="Save settings" fields={[['name','Name','text',u.name],['current','Current password','password'],['password','New password (optional)','password']]}/>
    </div>
   </section>
  </Page>
 );
}
