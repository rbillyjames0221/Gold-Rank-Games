import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { findGame } from '@/lib/content'
import { ManagedBody } from '@/components/ManagedBody'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
export const dynamic = 'force-dynamic'
type Args = { params: Promise<{ slug: string }> }
export async function generateMetadata({params}:Args): Promise<Metadata> {
 const {slug}=await params
 const game=await findGame(slug)
 return {title:game?.title||'Game not found',description:game?.seoDescription||game?.summary}
}
function mediaUrl(ref:unknown) { return ref&&typeof ref==='object'&&'url'in ref&&typeof ref.url==='string'?ref.url:null }
export default async function GameDetail({params}:Args){
 const {slug}=await params
 const game=await findGame(slug)
 if(!game)notFound()
 const cover=mediaUrl(game.cover)
 return <main className="grg-game-detail grg-site">
  <section className="grg-game-detail-hero">
   {cover?<img src={cover} alt={game.title+' official artwork'} className="grg-game-detail-image"/>:<div className="grg-game-detail-abstract" aria-hidden="true">{game.title.slice(0,1)}</div>}
   <div className="grg-game-detail-shade" aria-hidden="true"/>
   <div className="grg-wrap grg-game-detail-inner">
    <Link href="/games" className="grg-game-back"><ArrowLeft size={17}/> All games</Link>
    <div className="grg-game-detail-heading">
     <span className="grg-caption">GOLD RANK GAME / {game.genre||'INTERACTIVE EXPERIENCE'}</span>
     <h1>{game.title}</h1>
     <p>{game.summary}</p>
     <div className="grg-game-detail-buttons">
       {game.websiteURL?<a className="grg-action-light" href={game.websiteURL} target="_blank" rel="noopener noreferrer">Official website <ArrowUpRight size={18}/></a>:null}
       {game.downloadURL?<a className="grg-action-light" href={game.downloadURL} target="_blank" rel="noopener noreferrer">Get the game <ArrowUpRight size={18}/></a>:null}
       {game.communityURL?<a className="grg-underlined-action" href={game.communityURL} target="_blank" rel="noopener noreferrer">Community <ArrowUpRight size={18}/></a>:null}
     </div>
    </div>
   </div>
  </section>
  <section className="grg-detail-facts"><div className="grg-wrap grg-detail-facts-inner">
    <div><span>DEVELOPMENT STATUS</span><strong>{game.developmentStatus?.replaceAll('-',' ')||'In development'}</strong></div>
    <div><span>GENRE</span><strong>{game.genre||'To be announced'}</strong></div>
    <div><span>PLATFORMS</span><strong>{game.platforms?.length?game.platforms.join(' / '):'To be announced'}</strong></div>
  </div></section>
  <section className="grg-game-description"><div className="grg-wrap grg-game-description-grid">
   <div><span className="grg-caption">ABOUT THIS WORLD</span><h2>The story<br/>begins here.</h2></div>
   {game.body?<ManagedBody data={game.body as SerializedEditorState}/>:<p className="grg-description-placeholder">More about this world will be shared as the development team reveals it.</p>}
  </div></section>
  {game.gallery&&game.gallery.length?<section className="grg-game-gallery"><div className="grg-wrap"><div className="grg-game-gallery-head"><h2>Inside the game.</h2><span>OFFICIAL SCREENSHOTS</span></div>
   <div className="grg-game-gallery-grid">{(game.gallery as {image:unknown;caption?:string|null}[]).map((item,i)=>{
    const src=mediaUrl(item.image)
    return src?<figure key={i}><img src={src} alt={item.caption||game.title+' screenshot '+(i+1)} loading="lazy"/>{item.caption?<figcaption>{item.caption}</figcaption>:null}</figure>:null
   })}</div></div></section>:null}
  <div className="grg-game-end"><div className="grg-wrap"><Link href="/games" className="grg-text-arrow">More Gold Rank games <ArrowUpRight size={20}/></Link></div></div>
 </main>
}
