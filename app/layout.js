import './globals.css';
import Link from 'next/link';
import {PROMO} from '@/lib/plans';
import Nav from '@/components/Nav';
export const metadata={title:{default:'SECURITY HOST',template:'%s | SECURITY HOST'},description:'Minecraft, FiveM, Rust, Discord bots and VPS hosting.'};
export default function Layout({children}){return <html lang="en"><head><link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Montserrat:wght@400;600;800&display=swap"/></head><body>
 <p className="border-b border-white/10 bg-neutral-950 px-4 py-2 text-center text-sm"><span className="mr-2 rounded-full bg-white px-3 py-0.5 text-xs font-bold text-black">NEW</span>Use code <b className="text-white">{PROMO.code}</b> for {PROMO.percent}% off plans from ${PROMO.min}</p>
 <Nav/><main>{children}</main>
 <footer className="wrap mt-20 border-t border-white/10 py-8 text-sm text-neutral-500">SECURITY HOST. Your security, our priority.<p className="mt-2">Not an official Minecraft product. Not approved by or associated with Mojang or Microsoft.</p></footer>
</body></html>}
