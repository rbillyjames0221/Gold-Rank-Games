import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'

export const DEFAULT_MISSION = 'To make games with purpose—original experiences built with care, where curiosity is rewarded and every interaction matters.'
export const DEFAULT_VISION = 'A library of unforgettable worlds that players choose to return to, and stories they carry with them beyond the screen.'

export function StudioManifesto({
  mission = DEFAULT_MISSION,
  vision = DEFAULT_VISION,
  showLink = true,
}: { mission?: string; vision?: string; showLink?: boolean }) {
  return <section className="grg-manifesto" id="mission-vision" aria-labelledby="grg-manifesto-heading">
    <div className="grg-wrap">
      <div className="grg-manifesto-heading">
        <span className="grg-caption">THE GOLD RANK PHILOSOPHY</span>
        <h2 id="grg-manifesto-heading">Why we make<br/><em>what we make.</em></h2>
      </div>
      <div className="grg-principles">
        <article className="grg-principle">
          <span className="grg-principle-num">01 <i/> OUR MISSION</span>
          <h3>Meaningful play.<br/>Made with intention.</h3>
          <p>{mission}</p>
        </article>
        <article className="grg-principle">
          <span className="grg-principle-num">02 <i/> OUR VISION</span>
          <h3>Worlds that live<br/>beyond the game.</h3>
          <p>{vision}</p>
        </article>
      </div>
      {showLink ? <Link href="/about" className="grg-text-arrow">Discover the studio <ArrowUpRight size={19} aria-hidden="true" /></Link> : null}
    </div>
  </section>
}
