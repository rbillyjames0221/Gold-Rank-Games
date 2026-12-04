import Image from 'next/image'
import Link from 'next/link'

type Props = { compact?: boolean; footer?: boolean }
export function Brand({ compact = false, footer = false }: Props) {
  return (
    <Link className={'brand ' + (footer ? 'brand-footer ' : '') + (compact ? 'brand-compact' : '')} href="/" aria-label="Gold Rank Games home">
      <span className="brand-image-wrap">
        <Image src="/branding/grg-mark.webp" alt="" width={44} height={44} className="brand-symbol" priority />
      </span>
      {!compact && (
        <span className="brand-wordmark-wrap">
          <Image src="/branding/grg-wordmark.webp" alt="Gold Rank Games" width={198} height={64} className="brand-wordmark" priority />
        </span>
      )}
      {compact && <span className="brand-mobile-text">GOLD RANK <strong>GAMES</strong></span>}
    </Link>
  )
}
