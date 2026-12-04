import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
export default function NotFound(){return <main className="not-found container"><span className="section-index">404 / UNDISCOVERED TERRITORY</span><h1>Wrong turn.<br/><em>New adventure.</em></h1><p>That page doesn&apos;t exist—or may have moved somewhere else.</p><Link className="button button-dark" href="/">Back to home <ArrowUpRight size={18}/></Link></main>}
