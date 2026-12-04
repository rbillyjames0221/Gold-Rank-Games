import Link from 'next/link'
import { ArrowUpRight, Gamepad2 } from 'lucide-react'
import type { GamePreview } from '@/lib/content'
export function GameCard({ game, index }: { game: GamePreview; index: number }) {
  return <Link href={'/games/' + game.slug} className="game-card">
    <div className={'game-card-art game-card-art-' + (index % 3)}>
      {game.cover ? <img src={game.cover} alt={game.title + ' artwork'} loading="lazy" /> : <div className="game-card-symbol" aria-hidden="true"><Gamepad2 size={62} strokeWidth={1} /></div>}
      <span className="game-card-status">{game.status.replaceAll('-', ' ')}</span>
    </div>
    <div className="game-card-details"><div><p>{game.genre || 'Game'}</p><h3>{game.title}</h3></div><span className="circle-arrow"><ArrowUpRight size={21}/></span></div>
  </Link>
}
