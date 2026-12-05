# REFERENCE MOTION ANALYSIS — DEV IN THE HOOD (`devinthehood.com`)

**Prepared for:** ECHONYX (`React + Vite + GSAP`)  
**Primary Evidence:** Supplied mobile screen recording (`VIDEO-2026-12-06-01-54-55.mp4`, `00:00–00:44`)  
**Mode:** Analysis-only (no project source files or dependencies modified)

> **Note on Estimates:** All GSAP durations, delays, staggers, and easing curves in Section 7 are explicitly labeled as **estimates** inferred from the 1-fps/real-time visual pacing of the supplied recording. Only observed visual states are reported as facts.

---

## 1. SECTION BREAKDOWN

| # | Section | Observed Time | Background & Surface | Purpose & Visual Composition |
|---|---|---|---|---|
| **1** | **Opening Split Hero** | `00:00` | 50/50 split: warm cream (`#F1EEE6` w/ subtle grid) left, deep charcoal (`#101114` w/ dot constellation) right | Immediately communicates the dual-discipline thesis: `EVERY PRODUCT` (left, ink/red) vs `HAS TWO SIDES...` (right, cream/amber), with browser + phone UI on the left, terminal + server stack on the right, central `FRONT [VS] BACK` hex badge, and red `SCROLL DOWN ↓` pill. |
| **2** | **The Hood Reveal** | `00:01–00:07` | Full dark (`#101114`) with dot/star constellation | Editorial reveal: `MOST DEVELOPERS PICK A SIDE. THIS ONE PULLED UP HIS HOOD.` Centered red/charcoal split hooded character whose right-side amber wireframe strokes draw in progressively, followed by an identity strip (`JUL6ART · LEAD DEVELOPER · LUXEMBOURG · SINCE 2015`). |
| **3** | **02 The Street** | `00:07–00:08` | Warm cream (`#F1EEE6`) | Front-end project showcase (`THE FRONT IS WHAT PEOPLE SEE. — SCROLL SIDEWAYS`). Features illustrated storefront cards (`01 DEV IN THE CODE`) with striped awnings, window UI previews, red doors, and category/year metadata. |
| **4** | **03 The Factory** | `00:09–00:15` | Deep charcoal (`#101114`) with blueprint grid | Back-end/open-source showcase (`BEHIND THE SHOPS, A FACTORY. — SCROLL SIDEWAYS`). Features `BUNDLE GENERATOR ↗`, an overhead stamping press with red/amber/green lights, and a bottom conveyor belt (`00 / 13 SHIPPED` -> `13 / 13 SHIPPED`) that stamps package cards (`CORE-bundle`, `AUTH-bundle`, `AUDIT-bundle`, `DATAFLOW-bundle`) as `SHIPPED`. |
| **5** | **04 Under the Hood** | `00:16–00:24` | Deep charcoal (`#101114`) + cream profile card | Developer profile (`WHO IS UNDER THE HOOD?`). Red/black hooded character sits above a structured `PLAYER 1` card with availability dot, bio, 2×2 stats grid (`16` projects, `2015`, `4` nominations, `LU`), and a `FRONT —— [●] —— BACK` balance slider. |
| **6** | **05 Missions** | `00:25–00:29` | Warm cream (`#F1EEE6`) + dark detail card | Interactive engagement selector (`CHOOSE YOUR MISSION.`). Tapping `01 WEB PLATFORMS`, `02 APIS & INTEGRATIONS`, `03 E-COMMERCE`, or `04 FRONT-END & MOTION` updates the dark detail card below with tech tags, built shop thumbnails, and `CHOOSE THIS MISSION >`. |
| **7** | **Final Split CTA** | `00:30, 00:32` | 50/50 split: warm cream left, deep charcoal right | High-contrast closing beat: `LET'S BUILD DEV IN / THE WHOLE THING.` across the seam, `FRONT [+] BACK` pill, centered split hooded character with `START A PROJECT >` overlaid on the torso, and an email pill bridging into the footer. |
| **8** | **Contact Footer** | `00:31, 00:33–00:34` | Warm cream (`#F1EEE6`) | Grounded editorial footer with hexagonal brand mark, `GET IN TOUCH`, email, phone, social links (`GITHUB`, `LINKEDIN`, `STACK EXCHANGE`), copyright/role metadata, `BACK TO TOP ↑`, and W3C CSS badge. |
| **9** | **`/work` Route** | `00:35–00:44` | 50/50 split hero -> cream list -> 50/50 CTA | Dedicated archive view (`EVERY SHOP ON THE STREET.`) with `FRONT [16] BACK`, `$ ls /work` live-typing terminal list, filterable shop cards (`ALL`, `SAAS PLATFORM`, `DESIGN`, `FULL-STACK`, `FRONT-END`, `TOOLS`), and `YOUR SHOP NEXT?` split CTA. |

---

## 2. TIMESTAMP-BY-TIMESTAMP ANIMATION ANALYSIS

| Timestamp | State Before | Motion / Change During | Final State | Independent Elements | Direction & Transform Type |
|---|---|---|---|---|---|
| `00:00` | Hero settled at top of page | Static/idle state before scroll | `EVERY PRODUCT` \| `HAS TWO SIDES...`, browser/phone left, terminal/server right, `FRONT [VS] BACK`, `SCROLL DOWN ↓` | Left UI cards, right terminal/server, central VS badge & CTA | N/A (settled intro state) |
| `00:01–00:02` | Hero scrolls out upward | Dark dotted section enters; top headline (`MOST DEVELOPERS PICK A SIDE.`) fades/settles while second line (`THIS ONE PULLED UP HIS HOOD.`) reveals; character's right-side wireframe begins drawing | Full dark canvas with two-line headline, red/wireframe character, and white identity strip | Headline lines, right wireframe strokes, identity strip | Vertical scroll + opacity fade + SVG stroke draw (`stroke-dashoffset`) |
| `00:03–00:05` | User scrolls slightly up (`00:03`) then back down (`00:04–00:05`) | At `00:03`, right-side amber wireframe strokes retract/disappear, leaving only solid black face & dashed seam; scrolling down to `00:04` draws horizontal amber tick lines; at `00:05` full hood/shoulder wireframe & identity strip complete | Complete split character with drawn amber wireframe + `JUL6ART · LEAD DEVELOPER · LUXEMBOURG · SINCE 2015` strip | Character silhouette (anchored), right wireframe paths (scrubbed/triggered), horizontal ticks, identity strip | **Scroll-linked / scrubbed**: SVG strokes draw left-to-right / center-outward; identity strip reveals horizontally |
| `00:06–00:07` | Character centered on dark background | Left cream panel & right dark panel re-emerge behind the character as `02 THE STREET` enters from below | Fixed header returns cleanly; `02 THE STREET` heading + `01 DEV IN THE CODE` storefront visible | Split background panels, character, `02 THE STREET` heading | Vertical scroll transition bridging Section 2 -> Section 3 |
| `00:08–00:09` | `02 THE STREET` storefront visible | Horizontal swipe/scroll moves storefronts sideways (`DEV IN THE CODE` exits left) and transitions into `03 THE FACTORY` | Dark blueprint grid with `BEHIND THE SHOPS, A FACTORY.` and `CORE-BUNDLE` dashed outline | Storefront cards, factory header, bundle cards | Horizontal translation (`translateX`) + vertical section entry |
| `00:10–00:15` | Empty dashed `CORE-BUNDLE` box on conveyor (`00 / 13 SHIPPED`) | Horizontal scroll/swipe moves bundle cards right-to-left under the central stamping press; each card gets stamped `SHIPPED` in red as the counter increments (`01` -> `02` -> `04` -> `13 / 13 SHIPPED`), ending on amber `ON GITHUB` arrow | Counter reads `13 / 13 SHIPPED`; `ON GITHUB` banner exits into `04 UNDER THE HOOD` | Bundle cards, overhead press bar, `SHIPPED` stamp badge, conveyor counter | Horizontal translation + press vertical stamp + counter state update |
| `00:16–00:24` | `13 / 13 SHIPPED` exits top | `04 UNDER THE HOOD` enters; character sits behind desk/bezel; `PLAYER 1` cream card scrolls up with stats and `FRONT — BACK` slider | Full bio card + `16` projects / `2015` / `4` / `LU` grid + slider | Character, `PLAYER 1` card, slider thumb | Vertical scroll; card slides over lower character edge |
| `00:25–00:29` | `05 MISSIONS` list visible with `01 WEB PLATFORMS` active | Tapping `03 E-COMMERCE` (`00:27`) then `04 FRONT-END & MOTION` (`00:28`) highlights the row in blue/red and swaps the dark `MISSION SELECTED` card content | `04 MISSION SELECTED` with GSAP/SCSS/ACCESSIBILITY/SEO tags and `CHOOSE THIS MISSION >` | List rows, hex badge number, detail card text & thumbnails | Click/tap state swap + content crossfade/slide |
| `00:30–00:34` | `05 MISSIONS` exits top | Final 50/50 split CTA (`LET'S BUILD THE WHOLE THING.`) + character + `START A PROJECT >` scrolls into view, followed by warm-cream footer | Full warm-cream footer with email, social links, copyright, and `BACK TO TOP ↑` | Split panels, character, CTA pill, email pill, footer | Vertical scroll reveal; email pill bridges split CTA and cream footer |
| `00:35–00:38` | Footer on `/` after tapping navigation | Route transition to `/work`: cream left panel and dark right panel wipe/settle (`00:35–00:36`), then `EVERY SHOP / ON THE STREET.` + `$ ls /work` terminal types out 16 slugs line-by-line (`00:37–00:38`) | `/work` hero settled with `FRONT [16] BACK`, `SCROLL DOWN ↓`, and `16 shops on the street` in terminal | Left/right panels, shop thumbnails, terminal text lines | Route wipe + sequential line reveal in terminal |
| `00:39–00:44` | `02 THE SHOPS` filter pills & cards | Vertical scroll through shop cards (`01 DEV IN THE CODE`, `02 LËTZ KOLA V2`) into `/work` split CTA (`YOUR SHOP NEXT?`) and footer | `YOUR SHOP NEXT?` + red `START A PROJECT >` + warm-cream footer | Shop cards, filter pills, split CTA, footer | Native vertical scroll |

---

## 3. SCROLL BEHAVIOUR

1. **Normal Vertical Scrolling**: Primary navigation axis across the page (`Hero` -> `Hood Reveal` -> `The Street` -> `The Factory` -> `Under the Hood` -> `Missions` -> `Final CTA` -> `Footer`), and on `/work`.
2. **Horizontal Scrolling (`SCROLL SIDEWAYS`)**: Used specifically in `02 THE STREET` (`00:08`) and `03 THE FACTORY` (`00:09–00:15`) where project storefronts and bundle cards move horizontally across a conveyor/street track. *(Note: Excluded from ECHONYX Phase 1 per project scope.)*
3. **Scroll-Linked / Scrubbed Character Reveal (`00:01–00:05`)**: As evidenced by the user scrolling slightly up and down between `00:02` and `00:05`, the right-side amber wireframe of the hooded character **scrubs with scroll progress**—retracting when scrolled back up (`00:03`) and drawing forward (`00:04–00:05`) as scroll advances.
4. **Scroll-Triggered Reveals**: Headline lines, identity strip, `PLAYER 1` card, and `Final CTA` / `Footer` reveal cleanly as they enter the viewport.
5. **Section-to-Section Transitions**:
   - **Hero -> Hood Reveal**: 50/50 split dissolves/transitions into full-bleed dark `#101114` dot canvas.
   - **Hood Reveal -> The Street (`00:06–00:07`)**: Split cream/dark panels re-appear behind the character before handing off to full warm cream.
   - **Final CTA -> Contact Footer (`00:30–00:33`)**: Split cream/dark CTA meets the full-bleed warm-cream footer cleanly along a horizontal seam, bridged by the centered email pill.

---

## 4. CHARACTER ANIMATION (DEEP DIVE)

- **Shape & Proportions**:
  - Symmetrical outer silhouette divided down the exact vertical center (`50%` seam) by a dashed vertical line and a central hexagonal chest emblem.
  - **Left half (Frontend / Product)**: Solid `#ED2118` red hood and shoulder silhouette, recessed black face cavity, single crisp white/cream rounded-rectangle eye, and a single vertical white drawstring.
  - **Right half (Backend / Systems)**: Deep `#101114` / `#14171D` charcoal fill with `#FFB23E` warm-amber technical wireframe strokes: outer hood arc, inner face rim, rectangular amber-outlined eye, shoulder contour, horizontal measurement/rib lines, and right-side drawstring.
- **Layering (Back to Front)**:
  1. Subtle ambient dot/grid canvas.
  2. Torso / shoulders (left red fill, right dark + amber wireframe ribs).
  3. Outer hood (left red fill, right dark + amber stroke).
  4. Recessed face cavity + minimal rectangular eyes.
  5. Collar & drawstrings + central dashed seam + hexagonal chest badge.
  6. Foreground overlay strips (`JUL6ART · ...` in Hood Reveal, or `START A PROJECT >` pill in Final CTA).
- **SVG Stroke Drawing**:
  - The right-half wireframe paths are ideal for `getTotalLength()` + `stroke-dasharray` / `stroke-dashoffset` animation.
  - Notice at `00:04` that short horizontal tick lines extend from the center seam before the full hood outline & ribs complete at `00:05`.

---

## 5. FRONTEND / BACKEND HERO COMPOSITION

- **Split-Screen Proportions**: Strict `50% / 50%` vertical split (`#F1EEE6` left, `#101114` right) with a crisp central dividing seam.
- **Header**: Minimal top bar—hexagonal brand mark + stacked wordmark on the left (cream half), navigation/menu trigger on the right (dark half).
- **Headings**: Strictly separated into two halves so dark text never crosses onto charcoal and light/amber text never crosses onto cream:
  - Left (right-aligned toward seam): `EVERY` (ink) / `PRODUCT` (red)
  - Right (left-aligned from seam): `HAS TWO` (cream) / `SIDES...` (amber)
- **Browser & Phone Mockup (Left)**: Red-header browser window with 3 window dots, skeleton content blocks, image placeholder, CTA pill, and colour swatches; mobile phone frame below it.
- **Terminal & Server Stack (Right)**: Dark terminal (`#1D242E`) with muted window dots, `$` CLI commands, amber status output, blinking cursor; server rack units below with status LEDs.
- **Central Character & Connectors**: On desktop, the split hooded character bridges the center seam with thin technical connector lines linking to the browser/phone (left) and terminal/server (right). On mobile (`00:00`), the hero prioritizes the split headline, peeking browser/terminal edges, central `FRONT [VS] BACK` hex badge, and `SCROLL DOWN ↓` pill, saving the full-scale character reveal for Section 2 (`00:01–00:05`).
- **Identity Strip**: Horizontal bar (`NAME · ROLE · LOCATION / DISCIPLINES`) anchored cleanly at the bottom of the hero/reveal transition.

---

## 6. FINAL CTA AND CONTACT FOOTER

- **Split-Screen CTA (`00:30, 00:32, 00:42–00:43`)**:
  - Left `50%` warm cream (`#F1EEE6`), right `50%` deep charcoal (`#101114`).
  - Headline spans across the split with guaranteed contrast per half (dark ink on cream, cream/amber on charcoal).
  - Prominent red pill CTA (`START A PROJECT →`) centered on the seam.
- **Contact Footer (`00:31, 00:33–00:34, 00:42–00:44`)**:
  - Full-width warm cream (`#F1EEE6`) surface.
  - Clean vertical/two-column hierarchy: brand mark -> `GET IN TOUCH` -> primary email -> social links (`GITHUB`, `LINKEDIN`, etc.) -> bottom metadata (`© YEAR BRAND`, owner name, role) + `BACK TO TOP ↑` pill.
  - Fades/slides into view naturally on scroll without distracting continuous motion.

---

## 7. ANIMATION SPECIFICATION (GSAP ESTIMATES)

> **Important:** All numerical durations, delays, staggers, and easing strings below are **estimates** inferred from the video pacing.

| Sequence | Trigger Type | GSAP Timeline / Structure | Est. Duration | Est. Delay / Stagger | Est. Easing | Properties & SVG Mechanics | Desktop vs Mobile |
|---|---|---|---|---|---|---|---|
| **Hero Intro** | Mount (`useGSAP`) | Sequential `gsap.timeline()` | `1.4s–1.8s` total | `0.08s–0.12s` stagger | `power3.out`, `back.out(1.2)` (est.) | Panels `xPercent`/opacity; header `y`/opacity; headlines `x`/opacity; mockups `x`/opacity; character `scale`/opacity; connector `strokeDashoffset -> 0`; VS badge & CTA `y`/opacity | Shorter `x` travel on mobile (`16px` vs `32px`) |
| **Terminal Cursor** | Continuous loop | `gsap.to('.terminal-cursor', { repeat: -1, yoyo: true })` | `0.55s` (est.) | `0s` | `steps(1)` (est.) | `opacity: 0` blink | Identical; disabled under `prefers-reduced-motion` |
| **Hood Reveal** | `ScrollTrigger` (`top 72%`) | `gsap.timeline({ scrollTrigger })` | `1.2s–1.6s` total | `0.04s–0.14s` stagger | `power3.out`, `power2.inOut` (est.) | Eyebrow & headline lines `y`/opacity; character `scale` (`0.9 -> 1`); `.char-stroke-draw` `strokeDashoffset -> 0`; discipline pills `y`/opacity | Mobile uses `once: true` (or optional `scrub: 0.6` on desktop if desired) |
| **Final CTA** | `ScrollTrigger` (`top 76%`) | `gsap.from(...)` staggered | `0.6s` (est.) | `0.12s` stagger | `power3.out` (est.) | Eyebrow, headline lines, red CTA `y: 26 -> 0`, `opacity: 0 -> 1` | Identical |
| **Contact Footer** | `ScrollTrigger` (`top 88%`) | `gsap.from('.footer__col', ...)` | `0.55s` (est.) | `0.10s` stagger | `power3.out` (est.) | `y: 20 -> 0`, `opacity: 0 -> 1` | Stacks vertically on mobile |

---

## 8. ASSET REQUIREMENTS

| Asset | Recommended Implementation | Rationale |
|---|---|---|
| **Brand Mark & Hexagonal VS Badge** | Inline `<svg>` | Crisp at any DPR, animatable, tiny payload |
| **Hooded Developer Character** | Reusable inline `<svg>` (`HoodedCharacter`) | Enables individual `strokeDashoffset` wireframe drawing and split red/charcoal theming |
| **Browser, Phone, Terminal, Server** | Inline `<svg>` (`HeroArtwork`) | Keeps all connector lines mathematically aligned to mockup ports across viewports |
| **Grid & Dot/Star Backgrounds** | Pure CSS (`linear-gradient` / `radial-gradient`) | Zero network requests, sharp, GPU-friendly |
| **Typography** | `Space Grotesk` + `DM Mono` with `clamp()` | Bold editorial contrast and technical mono labels |
| **CTA Pills & Buttons** | Native `<a href>` / `<button>` styled in CSS | Accessible focus states, `44×44px` minimum touch targets |

---

## 9. MOBILE VS DESKTOP BEHAVIOUR

1. **Header**: Desktop shows logo + `INDEX` + `CONTACT` + separator + full availability text; mobile (`<= 760px`) hides availability text/separator (retaining the green status dot + compact nav) and `<= 420px` keeps `CONTACT` + logo cleanly inside their respective halves.
2. **Split Headline**: Both desktop and mobile use a strict `1fr 1fr` CSS Grid so `EVERY PRODUCT` stays on cream and `HAS TWO SIDES...` stays on charcoal with `clamp()` sizing—eliminating clipping at `320px–430px`.
3. **Hero Artwork Scale**: Desktop uses `min(720px, 92vw)` so the entire hero + identity strip fits above the fold at `1440×900`; mobile scales the SVG proportionally (`<= 96vw`) with zero horizontal overflow.
4. **Hood Reveal & Footer**: Desktop frames the character and footer in wide horizontal columns; mobile stacks footer columns and discipline pills vertically with `44px+` touch targets.
5. **Motion**: Native vertical browser scrolling on all devices (no scroll hijacking/Lenis); `gsap.matchMedia()` + `prefers-reduced-motion` ensures static final states when reduced motion is enabled.

---

## 10. IMPLEMENTATION ROADMAP (FOR ECHONYX)

1. **Centralize Config & Motion Hook**: Maintain `src/config/siteConfig.js` (no fake emails/metrics) and `src/hooks/useReducedMotion.js`.
2. **Modular SVG Artwork**: Keep `HoodedCharacter` and `HeroArtwork` cleanly separated with `.char-stroke-draw` and `.hero-draw-line` classes for GSAP `strokeDashoffset` animation.
3. **Strict Split-Grid Hero (`HeroIntro.jsx`)**: Lock left/right headlines into independent `50%` grid columns; verify `320px`, `360px`, `375px`, `390px`, `400px`, `430px`, `768px`, `1280px`, `1440px`.
4. **Hood Reveal Choreography (`HoodReveal.jsx`)**: Sequence headline lines -> character silhouette -> right-half amber wireframe stroke drawing -> discipline pills via `ScrollTrigger`.
5. **Split CTA & Cream Footer (`ProjectCTA.jsx`, `ContactFooter.jsx`)**: Ensure high contrast across the split seam (`mix-blend-mode: difference` + dark backing on `BUILD?`) and warm-cream footer stacking.
6. **Testing Checklist**:
   - [ ] Zero horizontal overflow (`scrollWidth <= innerWidth`) across all 9 target viewports
   - [ ] Zero console/runtime errors
   - [ ] All headlines legible with zero seam clipping
   - [ ] SVG stroke-draw and intro timelines play smoothly and respect `prefers-reduced-motion`
   - [ ] `44×44px` minimum touch targets and visible `:focus-visible` outlines
   - [ ] `npm run build` passes cleanly
