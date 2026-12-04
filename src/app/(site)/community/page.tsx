import Link from 'next/link'
import { ArrowUpRight, MessageCircle, Youtube, Instagram, Facebook, Globe } from 'lucide-react'
import type { Metadata } from 'next'
import { PageShell } from '@/components/PageShell'
import { getSiteSettings } from '@/lib/content'
export const metadata:Metadata={title:'Community',description:'Find the official communities and social channels of Gold Rank Games.'}
export const dynamic='force-dynamic'
export default async function CommunityPage() {
 const settings=await getSiteSettings()
 const social=[{title:'Discord',url:settings?.discordURL,icon:MessageCircle},{title:'YouTube',url:settings?.youtubeURL,icon:Youtube},{title:'Instagram',url:settings?.instagramURL,icon:Instagram},{title:'Facebook',url:settings?.facebookURL,icon:Facebook},{title:'X',url:settings?.xURL,icon:Globe}].filter(s=>Boolean(s.url))
 return <PageShell title="Good games. Great company." trail="COMMUNITY" description="Wherever you play, there's room for you here. Find our official channels and keep up with the studio.">
   {social.length?<div className="social-grid">{social.map(({title,url,icon:Icon})=><a href={url||'#'} target="_blank" rel="noopener noreferrer" className="social-card" key={title}><Icon size={28}/><span>{title}</span><ArrowUpRight size={21}/></a>)}</div>:
   <div className="empty-editorial"><span className="section-index">COMING SOON</span><h2>The conversation<br/>starts here.</h2><p>Official social and community channels will appear here once they&apos;re announced.</p><Link href="/contact" className="text-link">Contact the studio <ArrowUpRight size={18}/></Link></div>}
 </PageShell>
}
