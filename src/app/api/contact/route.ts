import { NextResponse, type NextRequest } from 'next/server'
import { z } from 'zod'
import { getPayload } from 'payload'
import config from '@payload-config'
const contact = z.object({
  name: z.string().trim().min(2).max(100),
  email: z.email().trim().max(254),
  subject: z.string().trim().min(3).max(150),
  message: z.string().trim().min(20).max(5000),
  website: z.string().optional(),
})
export async function POST(req: NextRequest) {
  const origin = req.headers.get('origin')
  if (origin && origin !== new URL(req.url).origin) return NextResponse.json({error:'Invalid origin.'},{status:403})
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) return NextResponse.json({error:'Contact service is being configured.'},{status:503})
  if (!(req.headers.get('content-type')||'').includes('application/json')) return NextResponse.json({error:'Expected JSON.'},{status:415})
  if (Number(req.headers.get('content-length')||'0') > 10000) return NextResponse.json({error:'Request too large.'},{status:413})
  let body: unknown
  try { body = await req.json() } catch { return NextResponse.json({error:'Invalid request.'},{status:400}) }
  const parsed = contact.safeParse(body)
  if (!parsed.success) return NextResponse.json({error:'Please check your details.'},{status:400})
  if (parsed.data.website) return NextResponse.json({ok:true},{status:201})
  try {
    await (await getPayload({config})).create({collection:'contact-messages',overrideAccess:true,
      data:{ name:parsed.data.name,email:parsed.data.email,subject:parsed.data.subject,message:parsed.data.message,state:'new' }})
    return NextResponse.json({ok:true},{status:201})
  } catch(error) { console.error('Contact submission failed:',error instanceof Error?error.name:'unknown'); return NextResponse.json({error:'Unable to send your message right now.'},{status:500}) }
}
