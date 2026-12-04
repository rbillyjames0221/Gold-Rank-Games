import Link from 'next/link'
import { ArrowUpRight, MapPin } from 'lucide-react'
import type { Metadata } from 'next'
import { PageShell } from '@/components/PageShell'
import { listJobs } from '@/lib/pages'
import { ManagedBody } from '@/components/ManagedBody'
export const metadata:Metadata={title:'Careers',description:'Explore opportunities to create games with Gold Rank Games.'}
export const dynamic='force-dynamic'
export default async function CareersPage() {
 const jobs=await listJobs()
 return <PageShell title="Make something matter." trail="CAREERS" description="We believe remarkable experiences come from people who care about creating them.">
  <div className="careers-intro"><h2>Good people.<br/>Great ideas.</h2><p>Find career opportunities and discover where your skills could help shape what&apos;s next.</p></div>
  {jobs.length?<div className="jobs-grid">{jobs.map(job=><article className="job-card" key={job.slug}><p className="section-index">{job.department||'OPPORTUNITY'}</p><h3>{job.title}</h3><span><MapPin size={16}/>{job.location||'Location to be confirmed'}{job.remote?' · Remote-friendly':''}</span>{job.details&&<ManagedBody data={job.details}/>} {job.applyURL&&<a className="text-link" href={job.applyURL} target="_blank" rel="noopener noreferrer">Apply <ArrowUpRight size={17}/></a>}</article>)}</div>:
   <div className="empty-editorial"><span className="section-index">OPPORTUNITIES</span><h2>No open roles<br/>right now.</h2><p>When openings become available, we&apos;ll publish them here.</p><Link href="/contact" className="text-link">Get in touch <ArrowUpRight size={18}/></Link></div>}
 </PageShell>
}
