import Link from 'next/link';
import {db} from '@/lib/db';
export default function Rate(){
 const r=db().prepare('SELECT COUNT(*) n,AVG(stars) a FROM reviews').get();
 const invite=process.env.DISCORD_URL||'https://discord.gg/rKfE2EHKs';
 return <section id="rate" className="card hot mt-20 !p-12 text-center">
  <h2 className="!mt-0 !mb-3 !text-4xl">Rate our service</h2>
  <p className="stars" aria-hidden="true">★★★★★</p>
  <p className="text-neutral-400">{r.n?`${r.a.toFixed(1)} out of 5, from ${r.n} customer review${r.n>1?'s':''}`:'No reviews yet. Be the first.'}</p>
  <div className="mt-6 flex flex-wrap justify-center gap-3">
   {process.env.VERCEL?<a className="btn" href={invite} target="_blank" rel="noreferrer">Rate us on Discord</a>:<Link className="btn" href="/reviews">Write a review</Link>}
   <Link className="btn-outline" href="/reviews">Read reviews</Link></div>
 </section>;
}
