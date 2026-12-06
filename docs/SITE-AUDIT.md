# Site Audit — 2026-12-06

Local production build (`next start -p 3011`), checked with the Awwwards MCP evidence tools and the browser pane at 1440×900.

## Evidence
| Check | Result |
|---|---|
| Load (real browser) | DOMContentLoaded and load at ~275 ms; ~1.39 MB transferred on first visit |
| Heaviest file | `models/bumblebee.glb` 531 KB, downloaded on first visit even when the hero shows the photo (the walking mascot pulls it in) |
| WebGL contexts on home | 2 live on load |
| Awwwards headless audits | Page-structure and accessibility runs time out waiting for `load` (45 s): the CPU-only headless browser stalls on WebGL. Not reproducible in a real browser. |
| Static anti-pattern scan | 93 findings: 0 high, 2 medium (infinite CSS animations), 91 info |
| Motion census | 9 CSS keyframe animations; section 2's GSAP scroll effect not detected (GSAP is bundled, not global) |
| Hover census (/contact) | 53 hover rules; buttons, links and cards all respond |
| Overflow | None at 1440 or 375 |
| Headings | One h1; h2 per section |
| Copy | ~400 words over 7 home sections |
| Awwwards index | Live search blocked (HTTP 403); cached robotics references only |

## Section notes
1. **Hero:** headline sits over a busy crowd photo; the photo/3D switch is small and easy to miss; the facts strip repeats the contact section.
2. **Section 2 (3D):** pinned 1.9 screens tall for 29 words. Works, but long on mobile.
3. **Services:** clean list; fine.
4. **Booking steps:** fine.
5. **Fleet:** four cards; unit renders for 002–004 are concept art (AI) and should be labelled as concepts or replaced with real photos when available.
6. **FAQ, booking:** fine.
7. **Walking mascot:** floats over every section's content at the bottom of the screen, including over cards and photos.

## References (Awwwards cache)
- Fauna Robotics: product close-up on a calm ground, native scroll, GSAP + WebGL, power ease-out.
- Death to Robots: full-bleed cinematic visual, two-line headline centred low, almost no other text.
- The Robot and Me: oversized type as the visual.

## Hero direction taken
Full-bleed event photo as the stage; a two-line headline that rises in on load behind a mask; one subline; two actions; a single "see unit 001 in 3D" link that drops into section 2, where the 3D model lives. No facts strip, no switch, no eyebrow chatter.

## Open
- `event-mall.jpg` is a generated stand-in. Replace with a real MASH event photograph as soon as one exists.
- Reduce first-visit weight: load `bumblebee.glb` only when the 3D section or mascot is near the viewport.
