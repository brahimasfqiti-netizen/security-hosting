import {notFound} from 'next/navigation';
import {getServices} from '@/lib/catalog';
import {Page,Plan} from '@/components/ui';
import Scene from '@/components/Scene';
export const dynamic='force-dynamic';
export default async function Service({params}){
 const {slug}=await params,all=getServices();if(!Object.hasOwn(all,slug))notFound();const s=all[slug];
 return <><Scene kind={slug}/><Page title={s.title} text={s.text}><div className="plans">{s.plans.map(p=><Plan key={p.id} plan={p} perks={s.perks}/>)}</div></Page></>;
}
