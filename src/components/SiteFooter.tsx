import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { Brand } from './Brand'
export function SiteFooter() {
  return <footer className="footer">
    <div className="container footer-top">
      <div className="footer-intro"><Brand footer /><p>Made for the moments that stay with you.</p></div>
      <div className="footer-columns">
        <div><h3>Explore</h3><Link href="/games">Our games</Link><Link href="/news">Latest news</Link><Link href="/about">The studio</Link><Link href="/careers">Careers</Link></div>
        <div><h3>Connect</h3><Link href="/community">Community</Link><Link href="/press">Press & media</Link><Link href="/contact">Get in touch</Link><Link href="/account">Your account</Link></div>
        <div><h3>Information</h3><Link href="/privacy">Privacy policy</Link><Link href="/terms">Terms of use</Link></div>
      </div>
    </div>
    <div className="container footer-bottom"><span>© {new Date().getFullYear()} Gold Rank Games. All rights reserved.</span><Link href="/contact">Let’s talk <ArrowUpRight size={15}/></Link></div>
  </footer>
}
