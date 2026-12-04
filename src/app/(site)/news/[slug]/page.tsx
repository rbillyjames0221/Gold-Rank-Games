import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArrowLeft } from 'lucide-react'
import { findPost } from '@/lib/content'
import { ManagedBody } from '@/components/ManagedBody'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
type Args={params:Promise<{slug:string}>}
export const dynamic='force-dynamic'
export async function generateMetadata({params}:Args):Promise<Metadata>{
 const post=await findPost((await params).slug);return {title:post?.title||'News not found',description:post?.seoDescription||post?.excerpt}
}
export default async function NewsDetail({params}:Args){
 const post=await findPost((await params).slug);if(!post)notFound()
 const cover=typeof post.cover==='object'&&post.cover&&'url'in post.cover?post.cover.url:null
 return <article className="article-page container"><Link href="/news" className="back-link"><ArrowLeft size={17}/> All updates</Link><div className="article-head"><p className="section-index">{post.category?.toUpperCase()||'STUDIO'} / {post.publishedAt?new Date(post.publishedAt).toLocaleDateString('en-US',{month:'long',day:'numeric',year:'numeric'}):'UPDATE'}</p><h1>{post.title}</h1><p>{post.excerpt}</p></div>{typeof cover==='string'&&<img className="article-cover" src={cover} alt={post.title+' cover'}/>}<div className="article-body"><ManagedBody data={post.body as SerializedEditorState}/></div></article>
}
