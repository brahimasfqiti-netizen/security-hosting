import {Page} from '@/components/ui';
import DemoPanel from '@/components/DemoPanel';
export const metadata={title:'Panel'};
export const dynamic='force-dynamic';
export default function Panel(){return <Page title="Server Panel" text="Try the demo, or sign in to your own panel.">
 {process.env.PANEL_URL&&<a className="btn mb-6" href={process.env.PANEL_URL}>Sign in to my servers</a>}<DemoPanel/></Page>}
