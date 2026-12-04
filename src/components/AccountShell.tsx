import Image from 'next/image'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import type { ReactNode } from 'react'
export function AccountShell({children}: {children:ReactNode}){
 return <main className="auth-layout"><aside className="auth-visual"><Link href="/" aria-label="Gold Rank Games home"><Image src="/branding/grg-mark.webp" alt="Gold Rank Games" width={140} height={140}/></Link>
  <div><h2>Your next<br/><span>adventure starts here.</span></h2><p>One account. The Gold Rank Games world.</p></div>
  <span className="section-index">GOLD RANK GAMES / ACCOUNTS</span>
 </aside><section className="auth-panel"><div className="auth-panel-inner"><Link href="/" className="form-top-link"><ArrowLeft size={17}/> Back to the studio</Link>{children}</div></section></main>
}
