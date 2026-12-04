import type { Metadata } from 'next'
import { PageShell } from '@/components/PageShell'
import { ContactForm } from '@/components/ContactForm'
export const metadata:Metadata={title:'Contact',description:'Get in touch with Gold Rank Games for inquiries, press, and partnerships.'}
export default function ContactPage(){
 return <PageShell title="Let's start a conversation." trail="GET IN TOUCH" description="Have a question, an idea or a partnership inquiry? We'd love to hear from you.">
   <div className="contact-layout"><div className="contact-aside"><p className="section-index">REACH OUT</p><h2>We make games.<br/>We value connection.</h2><p>Use this form for general inquiries, collaborations or press requests. If you have a question about an individual game, include the game&apos;s title in your message.</p></div><ContactForm/></div>
 </PageShell>
}
