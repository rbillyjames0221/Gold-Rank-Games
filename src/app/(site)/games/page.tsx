import type { Metadata } from 'next'
import { PageShell } from '@/components/PageShell'
import { GameCard } from '@/components/GameCard'
import { listGames } from '@/lib/content'
export const metadata: Metadata = { title:'Our Games', description:'Explore worlds and interactive experiences from Gold Rank Games.' }
export const dynamic = 'force-dynamic'
export default async function GamesPage() {
  const games = await listGames()
  return <PageShell title="Games worth discovering." trail="OUR GAMES" description="A home for everything we create. Explore our growing portfolio of interactive worlds.">
    {games.length ? <div className="games-grid games-list">{games.map((g,i)=><GameCard key={g.id} game={g} index={i}/>)}</div> :
      <div className="empty-editorial"><span className="section-index">WORK IN PROGRESS</span><h2>Every great world<br/>starts somewhere.</h2><p>There are no published game profiles just yet. New releases and projects will appear here as they are announced.</p></div>}
  </PageShell>
}
