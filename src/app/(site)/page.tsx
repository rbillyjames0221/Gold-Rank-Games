import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { ArrowDown, ArrowRight, ArrowUpRight, ExternalLink } from 'lucide-react'
import { GameShowcase } from '@/components/GameShowcase'
import { StudioManifesto, DEFAULT_MISSION, DEFAULT_VISION } from '@/components/StudioManifesto'
import { listGames, listNews, getSiteSettings } from '@/lib/content'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = { title: 'Gold Rank Games — Independent Game Studio', description: 'Explore the games, studio mission, latest updates and creative worlds of Gold Rank Games.' }

function NewsDate({ date }: { date?: string }) {
  if (!date) return <span>Studio news</span>
  const parsed = new Date(date)
  return <time dateTime={date}>{Number.isNaN(parsed.valueOf()) ? 'News update' : parsed.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' })}</time>
}
export default async function HomePage() {
  const [games, news, settings] = await Promise.all([listGames(30), listNews(5), getSiteSettings()])
  const featured = [...games].sort((a,b)=>Number(Boolean(b.featured))-Number(Boolean(a.featured)))
  const heroGame = featured.find(game=>Boolean(game.cover))
  const mission = settings?.missionVision?.mission || DEFAULT_MISSION
  const vision = settings?.missionVision?.vision || DEFAULT_VISION
  return <main className="grg-site">
    <section className="grg-opening" aria-labelledby="grg-home-title">
      <div className="grg-opening-art" aria-hidden="true">
        {heroGame?.cover ? <img className="grg-opening-gameart" src={heroGame.cover} alt=""/> : <>
          <div className="grg-aura"/>
          <div className="grg-orbit-1"/>
          <div className="grg-orbit-2"/>
          <div className="grg-orbit-3"/>
          <Image className="grg-opening-emblem" src="/branding/grg-mark.webp" width={850} height={850} priority alt=""/>
        </>}
      </div>
      <div className="grg-wrap grg-opening-inner">
        <div className="grg-vertical-legend" aria-hidden="true"><span>GRG—26</span><span>INDEPENDENT GAME STUDIO</span></div>
        <div className="grg-opening-copy">
          <p className="grg-opening-kicker">THE STUDIO BEHIND THE NEXT ADVENTURE</p>
          <h1 id="grg-home-title">We build<br/>worlds worth<br/><span>remembering.</span></h1>
          <p className="grg-opening-subtitle">Original games, lasting stories and moments built to stay with you.</p>
          <div className="grg-opening-actions">
            <Link href="#our-games" className="grg-action-light">Explore our games <ArrowUpRight size={18}/></Link>
            <Link href="/about" className="grg-underlined-action">Our story <ArrowRight size={18}/></Link>
          </div>
        </div>
        <div className="grg-opening-bottom"><span>CREATED WITH INTENTION. PLAYED WITH FEELING.</span><a href="#our-games">SCROLL TO EXPLORE <ArrowDown size={16}/></a></div>
      </div>
    </section>
    <section className="grg-portfolio" id="our-games" aria-labelledby="grg-portfolio-title">
      <div className="grg-wrap">
        <div className="grg-section-bar">
          <div><span className="grg-caption">OUR PORTFOLIO</span><h2 id="grg-portfolio-title">Games from<br/><em>our world.</em></h2></div>
          <div className="grg-section-assist"><p>Every title is a different place to go, a different story to experience.</p><Link href="/games" className="grg-text-arrow">Browse all games <ArrowUpRight size={18}/></Link></div>
        </div>
        <GameShowcase games={featured.slice(0,6)}/>
      </div>
    </section>
    <StudioManifesto mission={mission} vision={vision}/>
    <section className="grg-studio-story" aria-labelledby="grg-story-title">
      <div className="grg-story-symbol" aria-hidden="true"><Image src="/branding/grg-mark.webp" width={650} height={650} alt=""/></div>
      <div className="grg-wrap grg-story-layout">
        <div><span className="grg-caption">WHO WE ARE</span><h2 id="grg-story-title">The studio<br/>behind the <em>play.</em></h2></div>
        <div className="grg-story-right">
          <p>At Gold Rank Games, we see game development as more than building systems or filling a screen. It’s the craft of creating worlds people want to be part of.</p>
          <p>We bring together imagination, thoughtful design and a long-term commitment to the people who play.</p>
          <Link href="/about" className="grg-ink-link">More about Gold Rank Games <ArrowUpRight size={18}/></Link>
        </div>
      </div>
    </section>
    <section className="grg-news-home" aria-labelledby="grg-news-title">
      <div className="grg-wrap">
        <div className="grg-section-bar grg-section-bar-light">
          <div><span className="grg-caption">INSIDE THE STUDIO</span><h2 id="grg-news-title">Latest news<br/><em>& announcements.</em></h2></div>
          <Link href="/news" className="grg-text-arrow">All stories <ArrowUpRight size={19}/></Link>
        </div>
        {news.length ? <div className="grg-news-layout">
          <Link href={'/news/'+news[0].slug} className="grg-news-cover">
            {news[0].cover ? <img src={news[0].cover} alt={news[0].title+' cover'}/> : <div className="grg-news-monogram" aria-hidden="true">GRG</div>}
            <div className="grg-news-cover-info"><span>FEATURE STORY · <NewsDate date={news[0].publishedAt}/></span><h3>{news[0].title}</h3><span className="grg-news-view">Read story <ArrowUpRight size={17}/></span></div>
          </Link>
          <div className="grg-news-side" aria-label="Recent news">
            {news.slice(1,4).map((post,i)=><Link href={'/news/'+post.slug} className="grg-news-item" key={post.id}><span className="grg-news-item-n">{String(i+2).padStart(2,'0')}</span><div><span className="grg-news-item-date"><NewsDate date={post.publishedAt}/></span><h3>{post.title}</h3></div><ArrowUpRight size={20} aria-hidden="true"/></Link>)}
            <Link href="/news" className="grg-news-footer-link">Visit the newsroom <ArrowRight size={17}/></Link>
          </div>
        </div> : <div className="grg-news-holding">
          <div className="grg-news-symbol" aria-hidden="true">G<span>/</span>R</div>
          <div><span className="grg-micro">STUDIO NEWSROOM</span><h3>The stories begin here.</h3><p>News, development updates and game announcements will be posted here when they’re ready to share.</p><Link href="/news" className="grg-text-arrow">Visit the newsroom <ArrowUpRight size={18}/></Link></div>
        </div>}
      </div>
    </section>
    <section className="grg-community-call" aria-labelledby="grg-call-title">
      <div className="grg-wrap grg-call-grid">
        <div><span className="grg-caption">BE PART OF THE STORY</span><h2 id="grg-call-title">The next chapter<br/>is ours to <em>make.</em></h2></div>
        <div><p>Keep up with the studio, discover new worlds and join the Gold Rank Games community.</p><div className="grg-call-links"><Link href="/community" className="grg-action-dark">Find our community <ArrowUpRight size={17}/></Link><Link href="/account/register" className="grg-underlined-action grg-underlined-dark">Gold Rank ID <ExternalLink size={15}/></Link></div></div>
      </div>
    </section>
  </main>
}
