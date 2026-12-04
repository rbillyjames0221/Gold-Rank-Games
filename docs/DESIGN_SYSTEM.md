# Gold Rank Games — Design System

## Principle

Light editorial storytelling with distinct Gold Rank character. The studio identity leads, game imagery sells the work, whitespace is structural. No dashboard-looking card walls, fabricated metrics, omnipresent neon gradients, or gratuitous motion.

## Core tokens

| Role | Value |
| --- | --- |
| Paper | `#FFFFFF` |
| Soft surface | `#F7F7F5` |
| Headline ink | `#181818` |
| Body ink | `#4F5356` |
| Gold accent | `#D6A127` |
| Highlight gold | `#FFCA51` |
| Dark spotlight | `#111213` |
| Borders | `#E7E7E4` |
| Main content max width | 1300px |

## Typography

Headlines: strong sans with tight tracking, high-contrast scale and occasional editorial italic serif. Body: practical 15–18px web typography, readable line-height. Gold is never used for low-contrast small body copy.

## Media

- `public/branding/grg-mark.webp`: first supplied image, optimized.
- `public/branding/grg-wordmark.webp`: second supplied full wordmark, optimized.
- Originals are preserved in the conversation; uploaded on-black optimized derivatives in repository.
- Black details inside the logo are intentional: don't erase as transparent.
- Game imagery is supplied by CMS editors, not generated as fake game launches.

## Interaction

- Motion for React in `Reveal`: one-time 0.65s fade + ~25px reveal.
- Hover on links/buttons clarifies interactivity, never blocks keyboard focus.
- Media uses gentle scale only.
- `prefers-reduced-motion` disables decorative animation.
- Avoid scroll jank, unbounded parallax, loading transitions that hide content.

## Breakpoints

Desktop >960px, small tablet/mobile navigation ≤960px, narrow/mobile content ≤700px. Test 320, 375, 768, 1024, 1440 and 1920px widths, keyboard and 200% zoom.

## Unslop Anything

Design chart under `.unslop-anything/chart.md`; run its web-specific detector and verify every finding in context. This is an external repository skill, not the product framework. Prioritize broken tasks and inaccessible interactions over cosmetic warnings.
