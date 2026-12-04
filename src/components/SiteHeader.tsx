'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { Brand } from './Brand'

const links = [
 { label: 'Games', href: '/games' },
 { label: 'Our Studio', href: '/about' },
 { label: 'News', href: '/news' },
 { label: 'Careers', href: '/careers' },
 { label: 'Community', href: '/community' },
]
export function SiteHeader() {
 const pathname = usePathname()
 const [open, setOpen] = useState(false)
 const setMenuReady = useCallback((node: HTMLButtonElement | null) => { if (node) node.dataset.hydrated = 'true' }, [])
 useEffect(()=>{
   if(!open)return
   const old=document.body.style.overflow
   document.body.style.overflow='hidden'
   const escape=(event:KeyboardEvent)=>{if(event.key==='Escape')setOpen(false)}
   document.addEventListener('keydown',escape)
   return ()=>{document.body.style.overflow=old;document.removeEventListener('keydown',escape)}
 },[open])
 const navigate=()=>setOpen(false)
 return <header className="site-header grg-header">
   <div className="grg-wrap grg-header-inner">
     <Brand/>
     <nav className="grg-desktop-nav" aria-label="Primary navigation">
       {links.map(link=><Link href={link.href} key={link.href} aria-current={pathname===link.href?'page':undefined} className={pathname===link.href?'grg-nav-current':''}>{link.label}</Link>)}
     </nav>
     <div className="grg-header-end">
       <Link href="/account" className="grg-header-account">Gold Rank ID <ArrowUpRight size={16} aria-hidden="true"/></Link>
       <button ref={setMenuReady} type="button" className="grg-menu-toggle menu-toggle" aria-label={open?'Close menu':'Open menu'} aria-expanded={open} aria-controls="grg-mobile-nav" onClick={()=>setOpen(!open)}>{open?<X size={24}/>:<Menu size={24}/>}</button>
     </div>
   </div>
   <nav id="grg-mobile-nav" className={'grg-mobile-nav'+(open?' grg-mobile-open':'')} aria-label="Mobile navigation" aria-hidden={!open}>
     <div className="grg-mobile-inner">
       <span className="grg-micro">THE STUDIO</span>
       {links.map((link,i)=><Link key={link.href} tabIndex={open?0:-1} href={link.href} onClick={navigate}><span>{String(i+1).padStart(2,'0')}</span>{link.label}<ArrowUpRight size={19}/></Link>)}
       <Link tabIndex={open?0:-1} href="/contact" onClick={navigate}><span>06</span>Contact<ArrowUpRight size={19}/></Link>
       <Link tabIndex={open?0:-1} href="/account" onClick={navigate}><span>07</span>Gold Rank ID<ArrowUpRight size={19}/></Link>
       <p>GOLD RANK GAMES · WORLDS IN THE MAKING</p>
     </div>
   </nav>
 </header>
}