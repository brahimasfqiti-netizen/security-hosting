import Form from '@/components/Form';
import {Page} from '@/components/ui';
export const metadata={title:'Support'};
export const dynamic='force-dynamic';
const faq=[['How do I order?','Pick a plan, press Order Now and enter your details.'],['When is my service active?','After payment is confirmed and the server is set up.'],['Do plans renew automatically?','No. Each payment covers one term.'],['Where do I see invoices?','In the Client Area. Log in before ordering so orders appear there.']];
export default function Support(){const d=process.env.DISCORD_URL;return <Page title="Support" text="Read the common answers or open a ticket.">
 <div className="grid gap-8 md:grid-cols-2"><div>{faq.map(([q,a])=><details key={q} className="card mb-3"><summary className="cursor-pointer text-white">{q}</summary><p className="mt-2">{a}</p></details>)}
  {d?<a className="btn" href={d} target="_blank" rel="noreferrer">Join our Discord</a>:<p>Discord support is coming soon.</p>}</div>
 <div className="card"><h3 className="mb-4">Contact us</h3><Form action="ticket" button="Create ticket" fields={[['email','Email','email'],['subject','Subject'],['message','Message','area']]}/></div></div>
</Page>}
