import Link from 'next/link';
const INVITE=(process.env.DISCORD_URL||'https://discord.gg/rKfE2EHKs');
async function members(){
 try{const r=await fetch('https://discord.com/api/v10/invites/'+INVITE.split('/').pop()+'?with_counts=true',{next:{revalidate:600},signal:AbortSignal.timeout(3000)});return r.ok?(await r.json()).approximate_member_count:null}catch{return null}
}
const Drop=({label,children})=><div className="menu"><button>{label} ▾</button><div>{children}</div></div>;
export default async function Nav(){
 const n=await members();
 return <header className="sticky top-0 z-20 border-b border-white/10 bg-black/85 backdrop-blur"><nav className="wrap flex flex-wrap items-center gap-x-5 gap-y-2 py-3 text-sm">
  <Link href="/" className="mr-auto flex items-center gap-2 font-extrabold text-white"><img src="/logo.png" alt="" width="52" height="52" className="logo-glow"/>SECURITY HOST</Link>
  <Drop label="Game Servers">
   <Link href="/minecraft" className="art"><em>FROM $4/MO</em><b>Minecraft</b><small>Plugins and modpacks</small></Link>
   <Link href="/fivem" className="art"><em>FROM $8/MO</em><b>FiveM</b><small>GTA RP • OneSync</small></Link>
   <Link href="/rust" className="art"><em>FROM $10/MO</em><b>Rust</b><small>Oxide • High tickrate</small></Link>
  </Drop>
  <Drop label="Discord Bots"><p className="p-2"><b className="text-white">Discord bot hosting</b><small>From $1/mo</small></p><p className="chips">{['{ } Node.js','</> Python','☕ Java','♫ Lavalink','⚡ Bun'].map(x=><span key={x}>{x}</span>)}</p><Link href="/discord" className="btn w-full text-center !text-black">View plans →</Link></Drop>
  <Link href="/vps">VPS</Link><Link href="/free">Free Hosting</Link>
  <Drop label="More">{[['/support','✉','Contact'],['/reviews','☆','Reviews'],['/team','♛','Leadership'],['/panel','▣','Panel'],['/terms','▤','Terms of Service'],['/privacy','⛨','Privacy Policy'],['/refund','↻','Refund Policy']].map(([h,i,l])=><Link key={h} href={h}>{i}&nbsp; {l}</Link>)}</Drop>
  <a href={INVITE} target="_blank" rel="noreferrer" className="btn-outline !py-2">Discord{n?' · '+n.toLocaleString('en-US'):''}</a>
  <Link href="/client">Login</Link><Link href="/client#invoices">Billing</Link><Link href="/minecraft" className="btn snow !py-2.5">Deploy a server</Link>
 </nav></header>;
}
