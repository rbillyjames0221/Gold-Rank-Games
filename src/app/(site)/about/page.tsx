import Link from 'next/link'
import { ArrowUpRight, Compass, HeartHandshake, WandSparkles } from 'lucide-react'
import { PageShell } from '@/components/PageShell'
import { ManagedBody } from '@/components/ManagedBody'
import { findPage } from '@/lib/pages'
import type { Metadata } from 'next'
export const metadata:Metadata={title:'Our Studio',description:'Get to know Gold Rank Games and what drives us to create.'}
export const dynamic='force-dynamic'
export default async function AboutPage(){
 const page=await findPage('about')
 return <PageShell title={page?.title||'Building with imagination.'} trail="THE STUDIO" description={page?.intro||'Gold Rank Games creates interactive experiences designed to leave a lasting impression.'}>
    {page?.body?<ManagedBody data={page.body}/>:<>
      <div className="about-lead"><span className="section-index">OUR MINDSET</span><h2>Play is powerful.<br/><em>We take it seriously.</em></h2><p>We believe in giving ideas room to grow, championing thoughtful craft, and building experiences players genuinely want to return to.</p></div>
      <div className="value-grid"><div><Compass size={30}/><h3>Explore boldly.</h3><p>Follow curiosity. Build experiences that reward discovery.</p></div><div><WandSparkles size={30}/><h3>Care about craft.</h3><p>The details matter—from a single interaction to an entire world.</p></div><div><HeartHandshake size={30}/><h3>Make it memorable.</h3><p>Create meaningful moments people want to share.</p></div></div>
      <div className="inner-callout"><h3>We&apos;re just getting started.</h3><p>Follow our progress as the Gold Rank Games story unfolds.</p><Link href="/news" className="text-link">Latest from the studio <ArrowUpRight size={18}/></Link></div>
    </>}
  </PageShell>
}
