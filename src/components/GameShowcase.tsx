'use client'

import Link from 'next/link'
import { useCallback, useEffect, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown } from 'lucide-react'
import type { GamePreview } from '@/lib/content'

type Props = { games: GamePreview[]; variant?: 'home' | 'library' }

const statusLabel = (status: string) => status.replaceAll('-', ' ')
export function GameShowcase({ games, variant = 'home' }: Props) {
  const [active, setActive] = useState(0)
  const track = useRef<HTMLDivElement>(null)
  const count = games.length
  const go = useCallback((index: number) => {
    if (!count) return
    const next = (index + count) % count
    setActive(next)
    track.current?.querySelectorAll<HTMLElement>('[data-game-slide]')[next]?.scrollIntoView({
      behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
      block: 'nearest',
      inline: 'start',
    })
  }, [count])
  useEffect(() => {
    const node = track.current
    if (!node || count < 2) return
    const callback = () => {
      const slides = Array.from(node.querySelectorAll<HTMLElement>('[data-game-slide]'))
      let best = 0
      let distance = Infinity
      slides.forEach((slide, index) => {
        const offset = Math.abs(slide.offsetLeft - node.scrollLeft)
        if (offset < distance) { best = index; distance = offset }
      })
      setActive(best)
    }
    node.addEventListener('scroll', callback, { passive: true })
    return () => node.removeEventListener('scroll', callback)
  }, [count])
  if (!count) return (
    <div className="grg-vault" role="status">
      <div className="grg-vault-art" aria-hidden="true">
        <span className="grg-vault-rings"/>
        <span className="grg-vault-number">00</span>
        <span className="grg-vault-letter">G</span>
      </div>
      <div className="grg-vault-copy">
        <span className="grg-micro">A NEW LINEUP IS TAKING SHAPE</span>
        <h3>Every world<br/>starts with<br/><span>a first spark.</span></h3>
        <p>Our game collection is being prepared for its first official reveal. As titles are announced, you’ll find their worlds, trailers and updates right here.</p>
        <Link href="/news" className="grg-ink-link">Follow studio updates <ArrowUpRight size={17} aria-hidden="true" /></Link>
      </div>
      <div className="grg-vault-bottom"><span>GOLD RANK GAMES — THE GAME ARCHIVE</span><span>AWAITING FIRST REVEAL</span></div>
    </div>
  )
  return <div className={'grg-showcase grg-showcase-' + variant}>
    <div className="grg-showcase-track" ref={track} aria-label="Gold Rank Games portfolio" role="region" aria-roledescription="carousel">
      {games.map((game, index) =>
        <article key={game.id} className="grg-slide" data-game-slide aria-roledescription="slide" aria-label={(index + 1) + ' of ' + count + ': ' + game.title}>
          {game.cover
            ? <img src={game.cover} loading={index === 0 ? 'eager' : 'lazy'} alt={game.title + ' key art'} className="grg-slide-image" />
            : <div className="grg-slide-image grg-slide-abstract" aria-hidden="true"><span>{game.title.slice(0,1).toUpperCase()}</span></div>}
          <div className="grg-slide-shade" aria-hidden="true"/>
          <div className="grg-slide-info">
            <span className="grg-micro">{String(index + 1).padStart(2,'0')} / {String(count).padStart(2,'0')} &nbsp; · &nbsp; {game.status ? statusLabel(game.status) : 'Studio game'}</span>
            <h3>{game.title}</h3>
            <p>{game.summary}</p>
            <div className="grg-slide-actions">
              <Link href={'/games/' + game.slug} className="grg-action-light">Explore game <ArrowUpRight size={17} aria-hidden="true"/></Link>
              {game.platforms?.length ? <span className="grg-slide-platforms">{game.platforms.join('  /  ')}</span> : null}
            </div>
          </div>
        </article>)}
    </div>
    {count > 1 ? <div className="grg-showcase-controls">
      <div className="grg-steps" aria-label="Choose a game">
        {games.map((g, i) => <button key={g.id} aria-pressed={i===active} aria-label={'Show '+g.title} className={i===active?'grg-step-active':''} type="button" onClick={()=>go(i)}><span/></button>)}
      </div>
      <div className="grg-arrows"><button type="button" aria-label="Previous game" onClick={()=>go(active-1)}><ArrowLeft/></button><button type="button" aria-label="Next game" onClick={()=>go(active+1)}><ArrowRight/></button></div>
    </div> : <div className="grg-showcase-single"><span>ENTER THE WORLD</span><ChevronDown size={18}/></div>}
  </div>
}
