import {notFound} from 'next/navigation';
import {findPlan} from '@/lib/catalog';
import {user} from '@/lib/db';
import {Page} from '@/components/ui';
import Form from '@/components/Form';
export const metadata={title:'Order',robots:{index:false}};
export default async function Order({params}){
 const p=findPlan(decodeURIComponent((await params).plan));if(!p)notFound();
 const u=await user();
 return <Page title={'Order '+p.name} text={`$${p.price} per ${p.id.startsWith('domain:')?'year':'month'}. ${Object.entries(p.specs).map(x=>x.join(': ')).join(', ')}.`}>
  <div className="card max-w-lg"><Form action="order" hidden={{plan:p.id}} button="Create order" fields={[['name','Full name','text',u?.name],['email','Email','email',u?.email],['code','Promo code (optional)'],['notes','Notes (optional)','area']]}/></div>
 </Page>;
}
