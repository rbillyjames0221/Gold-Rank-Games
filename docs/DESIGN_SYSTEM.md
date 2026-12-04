# GOLD RANK GAMES — Design System

The company site is a **game publisher editorial surface**, not a SaaS dashboard.

## Information hierarchy

1. Home: cinematic studio identity and *Explore our games* CTA.
2. Portfolio: wide game art carousel fed by published CMS games.
3. Mission & vision: two explicit long-form statements editable by studio staff.
4. Studio: voice and creative approach.
5. Newsroom: one feature story and compact chronological updates.
6. Community and Gold Rank ID: optional continuation, never the first focus.

## Visual tokens

| Role | Value |
| --- | --- |
| Headline ink | `#151617` |
| Black | `#0b0c0e` |
| Graphite | `#202326` |
| Warm paper | `#f0eee8` |
| Off-white | `#f7f7f3` |
| Gold | `#d8b465` |
| Fine dark separator | `#c8c8c3` |

## Main component families

- `grg-header` with the original Gold Rank Games mark and wordmark.
- `grg-opening`: dark cinematic opening + optional approved game art.
- `GameShowcase`: 16:9 editorial game stage with touch scroll snapping and controls, or intentional unpublished-content state.
- `StudioManifesto`: separate mission/vision sections with no decorative cards.
- `grg-news-home`: one lead story + recent short articles.
- `grg-footer`: oversized signature wordmark and concise company links.

## Content

Use **approved owned game material** from the Payload media library. Do not publish images or titles from private repositories automatically; the original user supplied crest/wordmark may be used for studio identity only.

Fallback copy for mission/vision is **proposed**, not verified as the company's approved mission. Editors can change both without touching code.

## Accessibility

Semantic sections and headings, keyboard operable navigation and carousel controls, responsive mobile menu, visible focus states, readable body copy, reduced-motion support, content visible during server rendering.

## References and implementation reasoning

See `docs/REDESIGN_2026-12-05.md` for research and detailed decisions; `.unslop-anything/chart.md` tracks accepted studio brand exceptions.
