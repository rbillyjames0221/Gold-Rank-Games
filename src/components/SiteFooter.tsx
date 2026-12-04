import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Brand } from './Brand'
export function SiteFooter() {
 return <footer className="footer grg-footer">
   <div className="grg-wrap">
     <div className="grg-footer-main">
       <div className="grg-footer-intro"><Brand/><h2>Play changes<br/>everything.</h2><p>Independent thinking. Original worlds. Games made to be remembered.</p></div>
       <div className="grg-footer-nav">
         <div><h3>EXPLORE</h3><Link href="/games">Games</Link><Link href="/about">Our Studio</Link><Link href="/news">Newsroom</Link><Link href="/careers">Careers</Link></div>
         <div><h3>CONNECT</h3><Link href="/community">Community</Link><Link href="/account">Gold Rank ID</Link><Link href="/press">Press & Media</Link><Link href="/contact">Contact</Link></div>
         <div><h3>LEGAL</h3><Link href="/privacy">Privacy</Link><Link href="/terms">Terms of Use</Link></div>
       </div>
     </div>
     <div className="grg-footer-wordmark" aria-hidden="true">GOLD RANK GAMES<span>®</span></div>
     <div className="grg-footer-base"><span>© {new Date().getFullYear()} GOLD RANK GAMES. ALL RIGHTS RESERVED.</span><Link href="/contact">LET&apos;S TALK <ArrowUpRight size={15}/></Link></div>
   </div>
 </footer>
}
