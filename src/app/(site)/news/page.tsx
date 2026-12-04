import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { listNews } from '@/lib/content'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {title:'Newsroom & Announcements',description:'Official news, game reveals, development updates, and announcements from Gold Rank Games.'}
function dateLabel(value?:string){if(!value)return 'Studio update';const d=new Date(value);return Number.isNaN(d.valueOf())?'Studio update':d.toLocaleDateString('en-US',{month:'short',day:'numeric',year:'numeric'})}
export default async function NewsPage(){
 const posts=await listNews(100)
 const [first,...rest]=posts
 return <main className="grg-site">
  <section className="grg-interior-hero grg-news-hero"><div className="grg-interior-graphic" aria-hidden="true">NEWS</div><div className="grg-wrap grg-interior-inner"><span className="grg-caption">THE GOLD RANK NEWSROOM</span><h1>From our studio.<br/><em>To your screen.</em></h1><p>Game reveals, development notes, studio stories and everything happening in between.</p></div></section>
  <section className="grg-news-page"><div className="grg-wrap">
    <div className="grg-news-page-header"><h2>Latest dispatches.</h2><span>{String(posts.length).padStart(2,'0')} STORIES</span></div>
    {first?<><Link href={'/news/'+first.slug} className="grg-headline-story">
      <div className="grg-headline-art">{first.cover?<img src={first.cover} alt={first.title+' feature artwork'}/>:<div aria-hidden="true" className="grg-story-letter">GRG</div>}</div>
      <div className="grg-headline-copy"><span className="grg-caption">FEATURED UPDATE · {dateLabel(first.publishedAt)}</span><h3>{first.title}</h3><p>{first.excerpt}</p><span className="grg-text-arrow">Read article <ArrowUpRight size={18}/></span></div>
    </Link><div className="grg-news-catalog">
     {rest.map((post,i)=><Link href={'/news/'+post.slug} className="grg-news-list-row" key={post.id}><span className="grg-news-index">{String(i+2).padStart(2,'0')}</span><div><span className="grg-caption">{dateLabel(post.publishedAt)}</span><h3>{post.title}</h3><p>{post.excerpt}</p></div><ArrowUpRight size={21}/></Link>)}
    </div></>:<div className="grg-news-holding grg-news-holding-page"><div className="grg-news-symbol" aria-hidden="true">G<span>/</span>R</div><div><span className="grg-micro">THE STUDIO IS GETTING READY</span><h3>Stay tuned for<br/>what’s next.</h3><p>The newsroom is ready for officially published announcements. No invented press stories or release dates.</p><Link className="grg-text-arrow" href="/games">Explore our games <ArrowUpRight size={17}/></Link></div></div>}
   </div></section>
 </main>
}
