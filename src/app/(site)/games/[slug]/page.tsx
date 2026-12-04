import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, ArrowUpRight, MonitorPlay, Globe2 } from 'lucide-react'
import { findGame } from '@/lib/content'
import { ManagedBody } from '@/components/ManagedBody'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
export const dynamic = 'force-dynamic'
type Args={params:Promise<{slug:string}>}
export async function generateMetadata({params}:Args): Promise<Metadata> {
  const {slug}=await params; const game=await findGame(slug)
  return {title:game?.title||'Game not found',description:game?.seoDescription||game?.summary}
}
function url(ref: unknown) { return ref && typeof ref==='object' && 'url' in ref && typeof ref.url==='string'?ref.url:null }
export default async function GameDetail({params}:Args) {
  const {slug}=await params; const game=await findGame(slug); if(!game)notFound()
  const cover=url(game.cover)
  return <main className="detail-page container">
    <Link className="back-link" href="/games"><ArrowLeft size={17}/> All games</Link>
    <div className="detail-hero"><div><p className="section-index">{game.genre||'GAME'} / {game.developmentStatus?.replaceAll('-',' ')}</p><h1>{game.title}</h1><p className="detail-lead">{game.summary}</p>
      <div className="detail-actions">{game.websiteURL&&<a className="button button-dark" href={game.websiteURL} target="_blank" rel="noopener noreferrer">Official site <ArrowUpRight size={18}/></a>}{game.downloadURL&&<a className="button button-outline-dark" href={game.downloadURL} target="_blank" rel="noopener noreferrer">Get the game <ArrowUpRight size={18}/></a>}</div>
      {game.platforms && game.platforms.length>0&&<p className="platforms"><MonitorPlay size={17}/> {game.platforms.join(' · ')}</p>}
    </div><div className="detail-art">{cover?<img src={cover} alt={game.title+' artwork'}/>:<span className="detail-graphic-title">{game.title}</span>}</div></div>
    <section className="detail-content"><div><p className="section-index">INSIDE THE WORLD</p><h2>Discover the story.</h2></div><ManagedBody data={game.body as SerializedEditorState}/></section>
    {game.gallery && game.gallery.length>0&&<section className="gallery"><h2>Gallery</h2><div className="gallery-grid">{(game.gallery as {image: unknown; caption?: string | null}[]).map((item,i)=>{const src=url(item.image);return src?<figure key={i}><img src={src} alt={item.caption||game.title+' screenshot '+(i+1)} loading="lazy"/>{item.caption&&<figcaption>{item.caption}</figcaption>}</figure>:null})}</div></section>}
    {game.communityURL&&<a href={game.communityURL} className="text-link" target="_blank" rel="noopener noreferrer"><Globe2 size={20}/> Join the community <ArrowUpRight size={17}/></a>}
  </main>
}
