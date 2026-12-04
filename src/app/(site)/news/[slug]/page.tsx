import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { findPost } from '@/lib/content'
import { ManagedBody } from '@/components/ManagedBody'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
type Args={params:Promise<{slug:string}>}
export const dynamic='force-dynamic'
export async function generateMetadata({params}:Args):Promise<Metadata>{
 const post=await findPost((await params).slug)
 return {title:post?.title||'News not found',description:post?.seoDescription||post?.excerpt}
}
export default async function NewsDetail({params}:Args){
 const post=await findPost((await params).slug)
 if(!post)notFound()
 const cover=typeof post.cover==='object'&&post.cover&&'url' in post.cover?post.cover.url:null
 const date=post.publishedAt?new Date(post.publishedAt):null
 return <article className="grg-article grg-site">
  <header className="grg-article-hero"><div className="grg-wrap">
   <Link href="/news" className="grg-article-back"><ArrowLeft size={17}/> Back to newsroom</Link>
   <div className="grg-article-intro"><span className="grg-caption">{post.category?.toUpperCase()||'STUDIO NEWS'} · {date&&!Number.isNaN(date.valueOf())?date.toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'UPDATE'}</span>
    <h1>{post.title}</h1><p>{post.excerpt}</p>
   </div>
  </div></header>
  {typeof cover==='string'?<div className="grg-wrap grg-article-cover-wrap"><img className="grg-article-cover" src={cover} alt={post.title+' official news image'}/></div>:null}
  <div className="grg-wrap grg-article-content"><aside><span>THE GOLD RANK<br/>NEWSROOM</span><Link href="/news">View all updates <ArrowUpRight size={15}/></Link></aside><div><ManagedBody data={post.body as SerializedEditorState}/></div></div>
  <footer className="grg-article-bottom"><div className="grg-wrap"><Link href="/news" className="grg-text-arrow">Back to studio news <ArrowUpRight size={20}/></Link></div></footer>
 </article>
}
