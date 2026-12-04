import type { MetadataRoute } from 'next'
import { listGames, listNews } from '@/lib/content'
export const dynamic = 'force-dynamic'
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
 const origin=process.env.NEXT_PUBLIC_SITE_URL||(process.env.VERCEL_URL?'https://'+process.env.VERCEL_URL:'http://localhost:3000')
 const [games,posts]=await Promise.all([listGames(200),listNews(200)])
 const pages=['','games','about','news','careers','community','press','contact','privacy','terms'].map(page=>({url:origin+'/'+page,changeFrequency:'monthly' as const,priority:page===''?1:0.7}))
 return [...pages,...games.map(g=>({url:origin+'/games/'+g.slug,changeFrequency:'monthly' as const,priority:0.8})),...posts.map(p=>({url:origin+'/news/'+p.slug,changeFrequency:'weekly' as const,priority:0.7}))]
}
