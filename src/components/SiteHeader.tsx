'use client'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useCallback, useEffect, useState } from 'react'
import { Menu, X, ArrowUpRight } from 'lucide-react'
import { Brand } from './Brand'

const links = [
  { label: 'Games', href: '/games' },
  { label: 'Studio', href: '/about' },
  { label: 'News', href: '/news' },
  { label: 'Careers', href: '/careers' },
  { label: 'Contact', href: '/contact' },
]
export function SiteHeader() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  // React attaches this ref during hydration. Keep the menu testable before firing events.
  const setMenuReady = useCallback((node: HTMLButtonElement | null) => { if (node) node.dataset.hydrated = 'true' }, [])
  useEffect(() => {
    const original = document.body.style.overflow
    if (open) document.body.style.overflow = 'hidden'
    return () => { document.body.style.overflow = original }
  }, [open])
  return <header className="site-header">
    <div className="header-inner container">
      <div className="desktop-brand"><Brand /></div>
      <div className="mobile-brand"><Brand compact /></div>
      <nav className="desktop-nav" aria-label="Primary navigation">
        {links.map(link => <Link key={link.href} href={link.href} aria-current={pathname === link.href ? 'page' : undefined} className={pathname === link.href ? 'nav-active' : ''}>{link.label}</Link>)}
      </nav>
      <div className="header-actions">
        <Link href="/account" className="header-account">My account <ArrowUpRight size={15} aria-hidden="true" /></Link>
        <button ref={setMenuReady} className="menu-toggle" type="button" aria-label={open ? 'Close menu' : 'Open menu'} aria-expanded={open} aria-controls="mobile-nav" onClick={() => setOpen(!open)}>{open ? <X size={24} /> : <Menu size={24} />}</button>
      </div>
    </div>
    <nav className={'mobile-nav ' + (open ? 'mobile-nav-open' : '')} id="mobile-nav" aria-label="Mobile navigation" aria-hidden={!open}>
      {links.map(link => <Link tabIndex={open ? 0 : -1} href={link.href} key={link.href} onClick={() => setOpen(false)}>{link.label} <ArrowUpRight size={18}/></Link>)}
      <Link tabIndex={open ? 0 : -1} href="/account" onClick={() => setOpen(false)}>Gold Rank account <ArrowUpRight size={18}/></Link>
    </nav>
  </header>
}
