# ATLAS UNION SUMMIT 2026 — PRD

## Original Problem Statement
Build the FINAL flagship cinematic brochure/landing page for ATLAS UNION SUMMIT 2026.
Aesthetic mandate: Netflix + F1 + Cyberpunk + UN + Anime. Premium, futuristic, anime-inspired, elite Gen-Z. Strictly NOT a normal MUN brochure.

Color system (fixed): #090909, #111111, #D4AF37 (gold), #A100FF (cyber purple), #00D1FF (tech blue), #FF3B30 (redline red), #F5F5F5 (text).

User uploaded 1 logo + 4 anime character renders to be blended cinematically across sections.

## User Choices (locked in)
- **Site type**: Pure cinematic brochure/landing page — no backend, no forms.
- **CTAs**: External only.
  - Apply as Delegate → `https://www.auvreoglobal.com/`
  - Join Secretariat → Google Form (`...1Ddn65niqTsgAfNKAh6FnyQ8CTLrIEJXrEEDm7pONZUY/viewform`)
- **Character placement**: agent's discretion — Purple Mage → Hero, Blue Knight → Simulation Corps, Orange Ninja → Operation Redline, Mnemosa → Redline HQ.
- **Background removal**: Use CSS `mix-blend-mode` + `mask-image` radial gradients + drop-shadow glows — NO external bg removal API.
- **Payment**: Fees displayed as info only — no Razorpay/Stripe.

## Architecture
- **Stack**: React 19 (CRA + craco) + Tailwind v3 + Lucide-react icons (no extra libs).
- **No backend changes** — FastAPI server.py untouched (template default).
- **Pure CSS animations**: glitch, scanlines, redline-pulse, marquee, orbit, float, spark, blink, flash, loader-bar, fade-out, shine, grid-pan.
- **IntersectionObserver-driven reveals** via `useReveal` hook in `shared.jsx`.
- **Anime character blending**: `mix-blend-mode: lighten/screen` + `mask-image: radial-gradient` + drop-shadow glows per character accent color.

## Implemented (2026-12)
- ✅ Loading screen with ATLAS logo + orbiting rings, 2.5s fade-out
- ✅ Sticky Nav with backdrop blur on scroll, 7 anchor links, Apply + Secretariat CTAs, mobile menu
- ✅ Hero — title gradient, tactical HUD panel (Delhi Circuit ops), Purple Mage anime character, particles, soundwave, live UTC stamp
- ✅ Marquee strip (Protocol active / Delhi Circuit / Online Free etc.)
- ✅ Fee Structure — Standard ₹1000 (×4), Premium ₹1200 (×3), Press ₹700, School ₹800
- ✅ FREE ONLINE dramatic reveal — UNGA & AIPPM at ₹0 with stacked massive typography
- ✅ Selective Subsidized Access — 4 subsidy cards + intake-snapshot stat slab
- ✅ Modern Vaidya Council — DNA holographic visual, heartbeat trace SVG, 5 feature cards
- ✅ Atlas Simulation Corps — Blue Knight character, classified overlay, role badges, 6 capability cards
- ✅ Operation Redline — Orange Ninja, hijacked-broadcast marquee, code-black command panel with countdown + glitch terminal
- ✅ Redline HQ — Mnemosa, 7 zones (PS5, Refuel, Hydration, Charging, Music, Lounge, Dashboards), F1×Anime vibe card
- ✅ Partners — 5 partner cards + Global Energy Partner negotiation banner + marquee
- ✅ Experience Zones — asymmetric bento grid (7 zones)
- ✅ Final CTA — "Delhi Circuit Isn't Ready." → "This is Where It Begins." with skyline silhouette + neon spots + rotating logo watermark
- ✅ Footer — logo, ops links, social icons, dual CTAs
- ✅ Favicon = ATLAS logo
- ✅ All interactive elements have `data-testid`
- ✅ 100% testing_agent_v3 pass — 0 console errors, 0 broken images

## v3 Major Evolution (2026-12 — RA.One Aesthetic)
- ✅ **HologramFrame system** — anime characters now render as contained holographic projections (corner brackets, scan lines, holo-sweep, tag/ID/status labels, color tint) on BOTH desktop AND mobile (no more full-bleed stretched backgrounds). Applied to Hero (Purple Mage), Simulation Corps (Blue Knight), Operation Redline (Orange Ninja), Redline HQ (Mnemosa).
- ✅ **Shape-shifting 3D cubes** — pure CSS 3D `Cube` + `CubeCluster` components float across all major sections (19 cube-scene elements per render) with `cube-spin` + `cube-float` keyframes, color-tinted to section accent.
- ✅ **NEW Operating System section** (between MarqueeBar and Fees) — 6 stat cards (Councils 09, Operators 500+, Institutions 30+, Nations 12+, Operations 72hr, Languages EN/HI), 6 operating-pillar cards (Live Simulation, Educational Credibility, Institutional Networking, Leadership Exposure, Operational Realism, Tech Integration), institutional band ("For Institutions" + "For Delegates").
- ✅ **Premium pricing overhaul** — `.holo-card` with conic-gradient animated borders + price-shimmer text effect on hover. 11 holographic cards across the section. Cube accents inside the FREE reveal panel.
- ✅ **Redline HQ rebrand** — no more "esports/PS5 room"; now a Cyber Operations Bunker with 11 tactical/wellness zones (Command Dashboards, Operator Workstations, Briefing Theatre, Tactical Telemetry Wall, Refuel Bay, Hydration Station, Charging Bays, Ambient Audio Suites, Operator Wellness Lounge, Secure Network Mesh, Espresso Bar). Operating Philosophy card alongside the Mnemosa hologram.
- ✅ **Mobile parity locked** — hologram frames render as 350px contained boxes inside 390px viewport (verified by testing agent). Stats clean (EN/HI fits). Free cards no clipping (responsive xs:text-2xl).
- ✅ Nav adds OS link; mobile drawer carries `nav-link-*-mobile` testids.
- ✅ testing_agent_v3 returned 100% (19/19), 0 console errors, 0 broken images on 1920 and 390.

## Personas
- **Primary**: Elite Gen-Z delegates (16–24) hunting top-tier MUN-style circuits in India.
- **Secondary**: Secretariat applicants seeking premium creative/strategic roles.
- **Tertiary**: School administrators evaluating cohort placement.

## Backlog (P1 → P2)
- P1: Lightweight CMS-driven content (committee bios, schedule, faculty cast) — optional later.
- P1: Bring true PNG-transparent anime cuts (user can upload pre-cut PNGs anytime — design will auto-improve).
- P2: Countdown timer to event date (when announced).
- P2: Past edition recap reel section.
- P2: Live "Operation Redline" countdown widget keyed to event date.

## Conversion / Monetisation Idea
Add a curated **"Operator Pass"** bundle — a single premium tier that unlocks Modern Vaidya + Atlas Simulation Corps + F1 + Redline HQ priority queue + branded merch drop. Positioned as the "All-Access Operator Pass" with limited seats. Drives ARPU and creates social FOMO.

## Files
- `/app/frontend/src/App.js`
- `/app/frontend/src/App.css`, `/app/frontend/src/index.css`
- `/app/frontend/public/index.html` (fonts + favicon)
- `/app/frontend/src/components/atlas/` — 13 components (Loading, Nav, Hero, MarqueeBar, FeeStructure, Subsidized, ModernVaidya, SimulationCorps, OperationRedline, RedlineHQ, Partners, ExperienceZones, FinalCTA, Footer) + `shared.jsx` + `constants.js`

## Next Action Items
- (Optional) Replace anime images with true PNG-transparent cuts for even sharper blending.
- (Optional) Add an "Operator Pass" upsell tier to drive conversion.
- (Optional) Schedule + faculty/committee bio sections when content is ready.
