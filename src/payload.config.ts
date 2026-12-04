import { buildConfig } from 'payload'
import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import { vercelBlobStorage } from '@payloadcms/storage-vercel-blob'
import { resendAdapter } from '@payloadcms/email-resend'
import { Admins } from './cms/collections/Admins'
import { Members } from './cms/collections/Members'
import { Media } from './cms/collections/Media'
import { Games } from './cms/collections/Games'
import { Posts } from './cms/collections/Posts'
import { Pages } from './cms/collections/Pages'
import { Jobs } from './cms/collections/Jobs'
import { ContactMessages } from './cms/collections/ContactMessages'
import { SiteSettings } from './cms/globals/SiteSettings'

const siteOrigin = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : 'http://localhost:3000')
const emailReady = Boolean(process.env.RESEND_API_KEY && process.env.EMAIL_FROM)

export default buildConfig({
  serverURL: siteOrigin,
  admin: {
    user: 'admins',
    meta: { titleSuffix: ' · Gold Rank Games' },
    components: { graphics: { Icon: '/cms/components/Icon', Logo: '/cms/components/Logo' } },
  },
  secret: process.env.PAYLOAD_SECRET || '',
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL || 'postgres://localhost:5432/goldrankgames' },
  }),
  collections: [Admins, Members, Media, Games, Posts, Pages, Jobs, ContactMessages],
  globals: [SiteSettings],
  editor: lexicalEditor({}),
  email: emailReady ? resendAdapter({
    apiKey: process.env.RESEND_API_KEY!,
    defaultFromAddress: process.env.EMAIL_FROM!,
    defaultFromName: 'Gold Rank Games',
  }) : undefined,
  plugins: process.env.BLOB_READ_WRITE_TOKEN ? [
    vercelBlobStorage({ collections: { media: true }, token: process.env.BLOB_READ_WRITE_TOKEN, clientUploads: true }),
  ] : [],
  cors: [process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'],
  csrf: [process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000'],
  typescript: { outputFile: './src/payload-types.ts' },
})
