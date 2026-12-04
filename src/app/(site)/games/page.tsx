import type { Metadata } from 'next'
import Link from 'next/link'
import { ArrowUpRight } from 'lucide-react'
import { GameShowcase } from '@/components/GameShowcase'
import { listGames } from '@/lib/content'

export const dynamic = 'force-dynamic'
export const metadata: Metadata = {title: 'Games & Worlds', description: 'Discover every game in the Gold Rank Games collection, from first reveal to release.'}

export default async function GamesPage() {
  const games = await listGames(100)
  const featured = [...games].sort((a,b)=>Number(Boolean(b.featured))-Number(Boolean(a.featured)))
  return <main className="grg-site">
    <section className="grg-interior-hero grg-games-hero">
      <div className="grg-interior-graphic" aria-hidden="true">GAMES</div>
      <div className="grg-wrap grg-interior-inner"><span className="grg-caption">THE GOLD RANK GAMES COLLECTION</span><h1>Every game.<br/><em>Every world.</em></h1><p>Explore what we’re making. Each game has its own story, ideas and way to play.</p></div>
    </section>
    <section className="grg-portfolio grg-library" aria-labelledby="grg-library-title">
      <div className="grg-wrap"><div className="grg-section-bar"><div><span className="grg-caption">GOLD RANK CATALOGUE</span><h2 id="grg-library-title">The lineup.</h2></div><span className="grg-count">{String(games.length).padStart(2,'0')} PUBLISHED TITLES</span></div>
        <GameShowcase games={featured} variant="library"/>
        {games.length ? <div className="grg-game-grid" aria-label="All published game profiles">
          {games.map((game,i)=><Link href={'/games/'+game.slug} key={game.id} className="grg-game-tile">
            <div className="grg-game-tile-image">{game.cover?<img src={game.cover} alt={game.title+' artwork'} loading="lazy"/>:<span className="grg-tile-letter">{game.title.slice(0,1)}</span>}<span className="grg-game-tile-status">{game.status.replaceAll('-',' ')}</span></div>
            <div className="grg-tile-bottom"><div><span>{String(i+1).padStart(2,'0')} · {game.genre||'Game'}</span><h3>{game.title}</h3><p>{game.summary}</p></div><ArrowUpRight size={24}/></div>
          </Link>)}
        </div> : <p className="grg-quiet-note">Game profiles appear here when the studio publishes official announcements. No unreleased titles or private development assets are displayed without approval.</p>}
      </div>
    </section>
  </main>
}
