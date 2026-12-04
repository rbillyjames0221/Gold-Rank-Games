import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import type { Metadata } from 'next'
import { PageShell } from '@/components/PageShell'
import { listNews } from '@/lib/content'
export const metadata:Metadata={title:'News & Updates',description:'Latest news, announcements and development notes from Gold Rank Games.'}
export const dynamic='force-dynamic'
export default async function NewsPage(){
  const posts=await listNews()
  return <PageShell title="The latest from our world." trail="STUDIO JOURNAL" description="Announcements, ideas and notes from the people behind the worlds.">
    {posts.length?<div className="updates-list">{posts.map((post,i)=><Link className="update-row" key={post.id} href={'/news/'+post.slug}><span className="update-no">{String(i+1).padStart(2,'0')}</span><div><span className="update-date">{post.publishedAt?new Date(post.publishedAt).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'Studio update'}</span><h3>{post.title}</h3><p>{post.excerpt}</p></div><ArrowUpRight/></Link>)}</div>:
      <div className="empty-editorial"><span className="section-index">STAY TUNED</span><h2>Our stories are<br/>on the way.</h2><p>News and development stories will appear here as soon as they&apos;re published.</p></div>}
  </PageShell>
}
