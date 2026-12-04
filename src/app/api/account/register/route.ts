import { NextResponse, type NextRequest } from 'next/server'
import { getPayload } from 'payload'
import config from '@payload-config'
import { z } from 'zod'
const registration = z.object({
  displayName: z.string().trim().min(2).max(50),
  email: z.email().trim().max(254),
  password: z.string().min(12).max(128),
  website: z.string().optional(),
})
export async function POST(request: NextRequest) {
  const origin = request.headers.get('origin')
  if (origin && origin !== new URL(request.url).origin) return NextResponse.json({ error: 'Invalid request origin.' }, { status: 403 })
  // Public registration is deliberately fail-closed until email verification is configured.
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET || !process.env.RESEND_API_KEY || !process.env.EMAIL_FROM) {
    return NextResponse.json({ error: 'Registration is not yet available. Please check back soon.' }, { status: 503 })
  }
  const contentType = request.headers.get('content-type') || ''
  if (!contentType.includes('application/json')) return NextResponse.json({ error: 'Expected JSON.' }, { status: 415 })
  if (Number(request.headers.get('content-length') || '0') > 12000) return NextResponse.json({ error: 'Request too large.' }, { status: 413 })
  let body: unknown
  try { body = await request.json() } catch { return NextResponse.json({ error: 'Invalid request.' }, { status: 400 }) }
  const parsed = registration.safeParse(body)
  if (!parsed.success) return NextResponse.json({ error: 'Please check the form fields.', issues: parsed.error.flatten().fieldErrors }, { status: 400 })
  if (parsed.data.website) return NextResponse.json({ ok: true }, { status: 201 }) // honeypot
  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'members',
      overrideAccess: true,
      data: { email: parsed.data.email.toLowerCase(), password: parsed.data.password, displayName: parsed.data.displayName },
    })
    return NextResponse.json({ ok: true, message: 'Check your email for your account verification link.' }, { status: 201 })
  } catch (error) {
    console.error('Gold Rank account registration error:', error instanceof Error ? error.name : 'unknown')
    return NextResponse.json({ error: 'Unable to register this email address. Try another email or contact support.' }, { status: 409 })
  }
}
