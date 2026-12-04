import type { Metadata } from 'next'
import { PageShell } from '@/components/PageShell'
import { ManagedBody } from '@/components/ManagedBody'
import { findPage } from '@/lib/pages'
export const metadata:Metadata={title:'Terms of Use'}
export const dynamic='force-dynamic'
export default async function TermsPage(){
 const page=await findPage('terms')
 return <PageShell trail="LEGAL" title={page?.title||'Terms of use'} description={page?.intro||'Basic information about using the Gold Rank Games website.'}>
  {page?.body?<ManagedBody data={page.body}/>:<div className="legal-copy"><p><strong>Draft notice:</strong> Final terms, including the legal entity, governing law and dispute process, must be reviewed and published before public account registration is enabled.</p><h2>Website use</h2><p>Please use the website responsibly. Do not attempt unauthorized access, interfere with service operation or impersonate other users.</p><h2>Accounts</h2><p>Keep your sign-in credentials secure and provide a valid email address you control. Accounts may be disabled to protect users or the service from misuse.</p><h2>Brand and content</h2><p>The Gold Rank Games name, artwork, and related creative works are not licensed for commercial reuse merely because they are displayed on this site.</p></div>}
 </PageShell>
}
