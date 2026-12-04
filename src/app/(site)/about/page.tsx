import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { StudioManifesto, DEFAULT_MISSION, DEFAULT_VISION } from '@/components/StudioManifesto'
import { ManagedBody } from '@/components/ManagedBody'
import { findPage } from '@/lib/pages'
import { getSiteSettings } from '@/lib/content'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {title:'The Studio — Mission & Vision', description:'Meet Gold Rank Games, our mission, vision, and the creative principles behind our work.'}

export default async function AboutPage() {
 const [page, settings] = await Promise.all([findPage('about'), getSiteSettings()])
 const mission = settings?.missionVision?.mission || DEFAULT_MISSION
 const vision = settings?.missionVision?.vision || DEFAULT_VISION
 return <main className="grg-site">
   <section className="grg-interior-hero grg-about-hero">
     <div className="grg-interior-graphic" aria-hidden="true">GRG</div>
     <div className="grg-wrap grg-interior-inner"><span className="grg-caption">GET TO KNOW US</span><h1>The people<br/>behind <em>the worlds.</em></h1><p>{page?.intro || 'Gold Rank Games is a game studio driven by an interest in building thoughtful, memorable interactive worlds.'}</p></div>
   </section>
   <StudioManifesto mission={mission} vision={vision} showLink={false}/>
   <section className="grg-about-method"><div className="grg-wrap grg-about-method-grid"><div><span className="grg-caption">OUR CREATIVE APPROACH</span><h2>Made with<br/><em>purpose.</em></h2><p>We believe the best games have a point of view. Every mechanic, character and environment should serve the experience.</p></div><div className="grg-method-list">
      <article><span>01</span><div><h3>Make every moment count.</h3><p>Design with a clear purpose and respect for the player’s time.</p></div></article>
      <article><span>02</span><div><h3>Build worlds with character.</h3><p>Explore original ideas that give each game its own identity.</p></div></article>
      <article><span>03</span><div><h3>Keep listening. Keep improving.</h3><p>Long-lasting games grow through care, iteration and their communities.</p></div></article>
   </div></div></section>
   {page?.body ? <section className="grg-studio-editorial"><div className="grg-wrap grg-editorial-width"><ManagedBody data={page.body}/></div></section> : null}
   <section className="grg-about-outro"><div className="grg-wrap grg-about-outro-grid"><div><Image src="/branding/grg-mark.webp" alt="" width={300} height={300}/></div><div><span className="grg-caption">THE JOURNEY IS ONGOING</span><h2>The next world<br/>is always <em>ahead.</em></h2><Link href="/games" className="grg-action-light">Explore our games <ArrowUpRight size={18}/></Link></div></div></section>
 </main>
}
