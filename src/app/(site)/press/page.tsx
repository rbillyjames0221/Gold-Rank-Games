import Link from 'next/link'
import { ArrowUpRight, Download, ShieldCheck } from 'lucide-react'
import type { Metadata } from 'next'
import { PageShell } from '@/components/PageShell'
export const metadata:Metadata={title:'Press & Media',description:'Official Gold Rank Games brand assets and press inquiries.'}
export default function PressPage(){
 return <PageShell title="The story starts here." trail="PRESS & MEDIA" description="Brand resources and a direct line to the Gold Rank Games studio.">
  <div className="press-assets"><div className="press-preview"><img src="/branding/grg-wordmark.webp" alt="Gold Rank Games official wordmark"/></div><div><h2>Our identity.</h2><p>The Gold Rank Games emblem and full wordmark are the official studio marks. For editorial coverage, please preserve their appearance and proportions.</p><a href="/branding/grg-wordmark.webp" download className="button button-dark">Download wordmark <Download size={17}/></a><a href="/branding/grg-mark.webp" download className="text-link">Download emblem <Download size={17}/></a></div></div>
  <div className="inner-callout"><ShieldCheck size={26}/><h3>Press inquiries & partnerships</h3><p>For interviews, media requests, promotional use, and partnerships, reach the studio directly.</p><Link className="text-link" href="/contact">Contact Gold Rank Games <ArrowUpRight size={17}/></Link></div>
 </PageShell>
}
