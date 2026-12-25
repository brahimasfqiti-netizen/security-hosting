import {db,user} from '@/lib/db';
import {Page} from '@/components/ui';
import Form from '@/components/Form';
import Link from 'next/link';
export const metadata={title:'Reviews'};
export const dynamic='force-dynamic';
export default async function Reviews(){
 const u=await user(),list=db().prepare('SELECT r.*,u.name FROM reviews r JOIN users u ON u.id=r.user_id ORDER BY r.created DESC LIMIT 50').all();
 return <Page title="Reviews" text="Written by customers with a paid order."><div className="grid3">{list.map(r=><div key={r.user_id} className="card"><p className="text-xl text-white">{'★'.repeat(r.stars)}{'☆'.repeat(5-r.stars)}</p><p className="my-3">{r.text}</p><p className="text-sm text-neutral-500">{r.name}</p></div>)}</div>
  {!list.length&&<p>No reviews yet.</p>}
  <div className="card mt-10 max-w-lg">{u?<Form action="review" button="Send review" fields={[['stars','Stars (1 to 5)','number',5],['text','Your review','area']]}/>:<p><Link className="underline" href="/client">Log in</Link> to write a review.</p>}</div>
 </Page>;
}
