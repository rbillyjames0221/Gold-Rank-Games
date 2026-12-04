import type { ReactNode } from 'react'
import { Reveal } from './Reveal'
export function PageShell({ title, description, children, trail }: { title: string; description: string; children: ReactNode; trail?: string }) {
  return <>
    <div className="page-header"><div className="container">
      {trail && <p className="page-eyebrow">{trail}</p>}
      <Reveal><h1>{title}</h1><p className="page-description">{description}</p></Reveal>
    </div></div>
    <main className="container page-content">{children}</main>
  </>
}
