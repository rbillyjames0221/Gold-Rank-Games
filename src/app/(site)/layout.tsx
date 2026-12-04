import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { SiteHeader } from '@/components/SiteHeader'
import { SiteFooter } from '@/components/SiteFooter'
import './globals.css'
const origin = process.env.NEXT_PUBLIC_SITE_URL || (process.env.VERCEL_URL ? 'https://' + process.env.VERCEL_URL : 'http://localhost:3000')
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title: { default: 'Gold Rank Games | Worlds Worth Playing', template: '%s | Gold Rank Games' },
  description: 'Gold Rank Games is an independent game studio crafting worlds, moments and experiences worth playing.',
  openGraph: { title: 'Gold Rank Games', description: 'Worlds worth playing.', siteName: 'Gold Rank Games', type: 'website', images: ['/branding/grg-mark.webp'] },
  twitter: { card: 'summary_large_image' },
  icons: { icon: '/branding/grg-mark.webp', apple: '/branding/grg-mark.webp' },
}
export default function SiteLayout({ children }: { children: ReactNode }) {
  return <html lang="en"><body><a className="skip-link" href="#main-content">Skip to content</a><SiteHeader/><div id="main-content">{children}</div><SiteFooter/></body></html>
}
