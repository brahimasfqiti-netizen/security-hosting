import {Page} from '@/components/ui';
export const metadata={title:'Leadership'};
// Put your real team here.
const team=[['Founder','Add your name'],['Support lead','Add a name'],['Technical lead','Add a name']];
export default function Team(){return <Page title="Leadership" text="The people behind SECURITY HOST."><div className="grid3">{team.map(([r,n])=><div key={r} className="card text-center"><img src="/logo.png" alt="" width="80" height="80" className="mx-auto"/><h3 className="mt-3">{n}</h3><p className="text-neutral-400">{r}</p></div>)}</div></Page>}
