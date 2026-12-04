import Link from 'next/link'
import Image from 'next/image'
import { ArrowUpRight, ArrowRight, MoveUpRight, Sparkles } from 'lucide-react'
import { Reveal } from '@/components/Reveal'
import { GameCard } from '@/components/GameCard'
import { listGames, listNews, getSiteSettings } from '@/lib/content'
export const dynamic = 'force-dynamic'
export default async function HomePage() {
  const [games, posts, settings] = await Promise.all([listGames(3), listNews(3), getSiteSettings()])
  return <main>
    <section className="hero">
      <div className="container hero-grid">
        <div className="hero-copy">
          <Reveal><p className="brand-label"><span className="brand-label-dash"/> {settings?.homepage?.intro || 'Gold Rank Games · Independent Studio'}</p></Reveal>
          <Reveal delay={0.07}><h1>{settings?.homepage?.line1 || 'WORLDS'}<br/>{settings?.homepage?.line2 || 'WORTH'}<br/><span className="hero-gold">{settings?.homepage?.line3 || 'PLAYING.'}</span></h1></Reveal>
          <Reveal delay={0.15}><p className="hero-description">{settings?.homepage?.description || 'Big ideas. Memorable worlds. Experiences that stay with you long after the screen goes dark.'}</p>
            <div className="hero-buttons"><Link className="button button-dark" href="/games">Explore our games <ArrowUpRight size={18}/></Link><Link className="text-link" href="/about">Meet the studio <ArrowRight size={18}/></Link></div></Reveal>
        </div>
        <Reveal className="hero-visual" delay={0.16}>
          <div className="hero-art">
            <div className="hero-art-grid" aria-hidden="true"></div>
            <div className="hero-ring hero-ring-one" aria-hidden="true"></div>
            <div className="hero-ring hero-ring-two" aria-hidden="true"></div>
            <div className="hero-central-mark"><Image src="/branding/grg-mark.webp" alt="Gold Rank Games emblem" width={350} height={350} priority /></div>
            <div className="hero-art-caption"><span>GRG / 001</span><span>IMAGINATION UNLOCKED <MoveUpRight size={14}/></span></div>
          </div>
          <div className="hero-art-after"><span>01 / A NEW STANDARD OF PLAY</span><span>SCROLL TO EXPLORE ↓</span></div>
        </Reveal>
      </div>
      <div className="container hero-divider"><div/><span>BUILT WITH PURPOSE. PLAYED WITH PASSION.</span></div>
    </section>
    <section className="feature-section section-pad">
      <div className="container">
        <Reveal className="section-head"><div><p className="section-index">01 / OUR WORK</p><h2>Made to make<br/><em>an impression.</em></h2></div><Link href="/games" className="text-link">View all games <ArrowUpRight size={18}/></Link></Reveal>
        {games.length ? <div className="games-grid">{games.map((game,i)=><Reveal delay={i*0.08} key={game.id}><GameCard game={game} index={i}/></Reveal>)}</div> :
          <Reveal className="launch-panel"><div className="launch-graphic" aria-hidden="true"><div className="gold-orbit"/><span className="launch-glyph">G<span>R</span>G</span></div>
            <div className="launch-copy"><span className="eyebrow">THE NEXT CHAPTER</span><h3>Great things are<br/>taking shape.</h3><p>We&apos;re building the Gold Rank Games portfolio. Explore our studio and check back for announcements as our projects take form.</p><Link href="/news" className="button button-light">See studio updates <ArrowUpRight size={18}/></Link></div>
          </Reveal>}
      </div>
    </section>
    <section className="statement-section section-pad">
      <div className="container statement-grid"><Reveal><p className="section-index">02 / OUR APPROACH</p><h2>Not just games.<br/><span>Worlds to get lost in.</span></h2></Reveal>
        <Reveal delay={0.09}><div className="statement-copy"><Sparkles size={30} strokeWidth={1.1}/><p>We believe the best games do more than entertain. They spark curiosity, inspire connection, and create stories worth sharing.</p><Link href="/about" className="text-link">Our story <ArrowUpRight size={18}/></Link></div></Reveal>
      </div>
    </section>
    <section className="updates-section section-pad">
      <div className="container">
        <Reveal className="section-head"><div><p className="section-index">03 / THE LATEST</p><h2>From our world<br/><em>to yours.</em></h2></div><Link href="/news" className="text-link">All updates <ArrowUpRight size={18}/></Link></Reveal>
        {posts.length ? <div className="updates-list">{posts.map((post,i)=><Link key={post.id} href={'/news/'+post.slug} className="update-row"><span className="update-no">0{i+1}</span><div><span className="update-date">{post.publishedAt ? new Date(post.publishedAt).toLocaleDateString('en-US',{year:'numeric',month:'long',day:'numeric'}) : 'Studio update'}</span><h3>{post.title}</h3></div><ArrowUpRight/></Link>)}</div> :
          <div className="updates-empty"><p>Stories are on the way.</p><span>Studio news and development notes will appear here once published.</span></div>}
      </div>
    </section>
    <section className="cta-section"><div className="container cta-inner"><Reveal><div><span className="eyebrow">STAY IN THE LOOP</span><h2>Be part of<br/><i>what&apos;s next.</i></h2><p>Follow the studio, find our community, or create your Gold Rank Games account.</p></div><div className="cta-actions"><Link className="button button-gold" href="/account/register">Create your account <ArrowUpRight size={18}/></Link><Link className="button button-outline-white" href="/community">Join the community <ArrowRight size={18}/></Link></div></Reveal><div className="cta-watermark">GOLD RANK GAMES</div></div></section>
  </main>
}
