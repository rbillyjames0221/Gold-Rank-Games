import 'server-only'
import { getPayload } from 'payload'
import config from '@payload-config'
import type { SerializedEditorState } from '@payloadcms/richtext-lexical/lexical'
export type ManagedPage = { title: string; intro?: string | null; body?: SerializedEditorState | null }
export type JobPreview = { title: string; slug: string; department?: string | null; location?: string | null; remote?: boolean | null; applyURL?: string | null; details?: SerializedEditorState | null }
export async function findPage(slug: string): Promise<ManagedPage | null> {
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return null
  try {
    const data = await (await getPayload({config})).find({collection:'pages',overrideAccess:false,where:{and:[{slug:{equals:slug}},{_status:{equals:'published'}}]},limit:1})
    return data.docs[0] ? {title:data.docs[0].title,intro:data.docs[0].intro,body:data.docs[0].body as SerializedEditorState} : null
  } catch(error) { console.error('Page fetch error:', error); return null }
}
export async function listJobs(): Promise<JobPreview[]> {
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return []
  try {
    const data = await (await getPayload({config})).find({collection:'jobs',overrideAccess:false,where:{_status:{equals:'published'}},limit:100,sort:'-updatedAt'})
    return data.docs as unknown as JobPreview[]
  } catch(error) { console.error('Careers fetch error:',error); return [] }
}
