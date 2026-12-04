import 'dotenv/config'
import { getPayload } from 'payload'
import config from '../src/payload.config'
async function main() {
  const email = process.env.ADMIN_BOOTSTRAP_EMAIL?.trim().toLowerCase()
  const password = process.env.ADMIN_BOOTSTRAP_PASSWORD
  if (!process.env.DATABASE_URL || !process.env.PAYLOAD_SECRET) throw new Error('DATABASE_URL and PAYLOAD_SECRET must be configured.')
  if (!email || !password || password.length < 16) throw new Error('Set ADMIN_BOOTSTRAP_EMAIL and ADMIN_BOOTSTRAP_PASSWORD (16+ characters) temporarily.')
  const payload = await getPayload({ config })
  const existing = await payload.find({ collection: 'admins', overrideAccess: true, limit: 1 })
  if (existing.totalDocs > 0) throw new Error('At least one administrator already exists. Bootstrap is disabled.')
  await payload.create({ collection: 'admins', overrideAccess: true, data: { email, password, name: 'Studio administrator', role: 'admin' } })
  console.log('Created initial Gold Rank Games administrator. Remove bootstrap credentials from your environment.')
  await payload.db.destroy?.()
}
main().catch(err => { console.error(err.message); process.exitCode = 1 })
