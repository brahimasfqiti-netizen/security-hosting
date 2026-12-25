import Link from 'next/link';
import {LOCATION} from '@/lib/plans';
export const money=n=>'$'+Number(n).toFixed(2);
export const Page=({title,text,children})=><div className="wrap py-14"><h1>{title}</h1><p className="mt-3 max-w-xl text-neutral-400">{text}</p><div className="mt-10">{children}</div></div>;
export const Flag=()=><svg viewBox="0 0 5 3" width="24" height="15" role="img" aria-label={LOCATION.name} className="rounded-sm"><path fill="#000" d="M0 0h5v1H0z"/><path fill="#d00" d="M0 1h5v1H0z"/><path fill="#fc0" d="M0 2h5v1H0z"/></svg>;
// Plan pictures from public/plans. Other plans use the drawings below.
const PICS={'mc-coal':'coal','mc-diamond':'diamond','mc-copper':'copper','mc-iron':'iron','mc-gold':'gold'},TINT={'mc-copper':'#e08a5b','mc-iron':'#d5d9e2','mc-gold':'#f5c542'};
// Original artwork.
const art={coal:<><path d="M20 10l24 4 14 20-10 20-28 2L6 36z" fill="#444"/><path d="M20 10l12 20-26 6zM44 14L32 30l26 4z" fill="#888"/></>,ingot:<><path d="M6 34L36 14l22 9-31 22z" fill="currentColor"/><path d="M6 34l21 11v11L9 46z" fill="currentColor" opacity=".72"/><path d="M27 45l31-22 2 11-33 22z" fill="currentColor" opacity=".45"/><path d="M14 33l22-15 13 5-23 16z" fill="#fff" opacity=".35"/><path d="M54 6l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" fill="#fff"/></>,gem:<><path d="M16 12h32l12 16-28 28L4 28z" fill="#fff"/><path d="M4 28h56M24 12l-6 16 14 28 14-28-6-16" fill="none" stroke="#555" strokeWidth="2"/></>,bot:<><circle cx="32" cy="8" r="4" fill="#fff"/><path d="M32 10v10" stroke="#fff" strokeWidth="3"/><rect x="10" y="20" width="44" height="32" rx="10" fill="#ddd"/><rect x="16" y="28" width="32" height="14" rx="7" fill="#111"/><circle cx="25" cy="35" r="3" fill="#fff"/><circle cx="39" cy="35" r="3" fill="#fff"/></>};
const picOf=id=>PICS[id]||(id.startsWith('rs-')?'rust':id.startsWith('fm-')?'fivem':null);
export const Plan=({plan,perks=[],free})=><article className={'card relative flex flex-col '+(plan.popular?'hot':'')}>
 {plan.popular&&<span className="tag">Most picked</span>}
 <div className="flex items-start justify-between"><h3 className="text-xl">{plan.name}</h3>{picOf(plan.id)?<img src={'/plans/'+picOf(plan.id)+'.png'} alt="" width="62" height="62" className="icon h-16 w-16 object-contain drop-shadow-[0_0_10px_#ffffff88]"/>:<svg viewBox="0 0 64 64" width="62" height="62" aria-hidden="true" className="icon" style={{color:TINT[plan.id]||'#fff'}}>{art[plan.icon]}</svg>}</div>
 <p className="text-4xl font-extrabold text-white">{free?'Free':money(plan.price)}{!free&&<span className="text-sm font-normal text-neutral-400"> /mo</span>}</p>
 <p className="mt-2 text-sm text-neutral-400">{free?'Minecraft server':plan.use}</p>
 <dl className="my-5 border-y border-white/10 py-3">{Object.entries(plan.specs).map(([k,v])=><div key={k} className="flex justify-between py-1.5"><dt className="text-neutral-400">{k}</dt><dd className="font-bold text-white">{v}</dd></div>)}</dl>
 <ul className="mb-6 grow space-y-2 text-sm">{(free?[plan.use]:perks).map(x=><li key={x}>✓ {x}</li>)}</ul>
 {free?<a className={(plan.popular?'btn':'btn-outline')+' text-center'} href={process.env.DISCORD_URL||'https://discord.gg/rKfE2EHKs'} target="_blank" rel="noreferrer">Claim on Discord →</a>:<Link className={(plan.popular?'btn':'btn-outline')+' text-center'} href={'/order/'+plan.id}>Order now →</Link>}
 <p className="mt-4 flex items-center justify-center gap-2 text-sm text-neutral-400">Hosted in {LOCATION.name} <Flag/></p>
</article>;
