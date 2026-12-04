import type { Metadata } from 'next'
import Link from 'next/link'
import { PageShell } from '@/components/PageShell'
import { ManagedBody } from '@/components/ManagedBody'
import { findPage } from '@/lib/pages'
export const metadata:Metadata={title:'Privacy Policy'}
export const dynamic='force-dynamic'
export default async function PrivacyPage(){
 const page=await findPage('privacy')
 return <PageShell trail="LEGAL" title={page?.title||'Privacy & your data'} description={page?.intro||'How this website handles information when you register or contact us.'}>
  {page?.body?<ManagedBody data={page.body}/>:<div className="legal-copy"><p><strong>Policy status:</strong> This is an implementation-level privacy summary, not a finalized company privacy policy. A complete policy will be published before public accounts are activated.</p><h2>Information collected</h2><p>When registration is enabled, Gold Rank Games collects an email address, display name, and authentication information. Passwords are processed by the authentication system and not stored as plain text. Contact forms collect the name, email, subject and message you enter.</p><h2>How it is used</h2><p>We use account information to provide sign-in, verification and password recovery. Contact requests are saved so the studio can respond. Essential session cookies keep accounts signed in.</p><h2>Service providers</h2><p>Our implementation uses hosted infrastructure and may use PostgreSQL storage, Vercel Blob, and an email delivery service. Production configuration determines which providers process submitted data.</p><h2>Questions and requests</h2><p>You can request information about your account or inquire about privacy through the <Link href="/contact">contact form</Link>.</p></div>}
 </PageShell>
}
