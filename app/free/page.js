import {free} from '@/lib/plans';
import {Page,Plan} from '@/components/ui';
export const metadata={title:'Free Hosting'};
export const dynamic='force-dynamic';
export default function Free(){return <Page title="Free Hosting" text="Invite friends or boost our Discord and claim a server."><div className="grid3">{free.map(p=><Plan key={p.id} plan={p} free/>)}</div></Page>}
