import 'server-only'
import { getPayload } from 'payload'
import config from '@payload-config'

export type GamePreview = {
  title: string; slug: string; summary: string; genre: string
  status: string; cover?: string; platforms?: string[]; featured?: boolean; id: string
}
export type NewsPreview = {
  title: string; slug: string; excerpt: string; publishedAt?: string; cover?: string; id: string
}
const enabled = Boolean(process.env.DATABASE_URL && process.env.PAYLOAD_SECRET)
async function cms() {
  return getPayload({ config })
}
function mediaUrl(ref: unknown): string | undefined {
  if (ref && typeof ref === 'object' && 'url' in ref && typeof ref.url === 'string') return ref.url
  return undefined
}
export async function listGames(limit = 24): Promise<GamePreview[]> {
  if (!enabled) return []
  try {
    const data = await (await cms()).find({ collection: 'games', overrideAccess: false, where: { _status: { equals: 'published' } }, sort: '-updatedAt', limit, depth: 1 })
    return data.docs.map(d => ({ id: String(d.id), title: d.title, slug: d.slug, summary: d.summary, genre: d.genre || '',
      status: d.developmentStatus || 'in-development', cover: mediaUrl(d.cover), platforms: d.platforms || [], featured: Boolean(d.featured) }))
  } catch (error) { console.error('Published games unavailable:', error); return [] }
}
export async function listNews(limit = 18): Promise<NewsPreview[]> {
  if (!enabled) return []
  try {
    const data = await (await cms()).find({ collection: 'posts', overrideAccess: false, where: { _status: { equals: 'published' } }, sort: '-publishedAt', limit, depth: 1 })
    return data.docs.map(d => ({ id: String(d.id), title: d.title, slug: d.slug, excerpt: d.excerpt, cover: mediaUrl(d.cover), publishedAt: d.publishedAt || undefined }))
  } catch (error) { console.error('Published news unavailable:', error); return [] }
}
export async function findGame(slug: string) {
  if (!enabled) return null
  try {
    const data = await (await cms()).find({ collection: 'games', overrideAccess: false, where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] }, limit: 1, depth: 2 })
    return data.docs[0] || null
  } catch (error) { console.error('Game unavailable:', error); return null }
}
export async function findPost(slug: string) {
  if (!enabled) return null
  try {
    const data = await (await cms()).find({ collection: 'posts', overrideAccess: false, where: { and: [{ slug: { equals: slug } }, { _status: { equals: 'published' } }] }, limit: 1, depth: 2 })
    return data.docs[0] || null
  } catch (error) { console.error('Post unavailable:', error); return null }
}
export async function getSiteSettings() {
  if (!enabled) return null
  try { return await (await cms()).findGlobal({ slug: 'site-settings', overrideAccess: false }) }
  catch (error) { console.error('Site settings unavailable:', error); return null }
}
