# Uraan AI — Homepage Specification
**Version 2.0 — April 2026**
*specs/homepage-spec.md*

---

## Page Overview

**Route:** /
**File:** src/app/page.tsx
**Mode:** Light — Tactical Linen base (#F0F2F0)

**Job:** Immediately communicate what Uraan AI is as a company.
Sell the company — not any specific product. Show the breadth of
what we build, who we serve, and why we exist. ENGAGE and other
products live on /products. This page is the company's front door.

**Reference: how comparable companies structure their homepage:**
- Anduril — mission statement up front, capability areas,
  cinematic weight, no product deep-dive
- Palantir — what we do, who we serve, impact. Restrained, authoritative.
- Elbit Systems — capability pillars, company breadth, then products
- Leonardo — "we are a global high-tech company" framing first

**Page sections (in order):**
1. Navigation
2. Hero
3. Mission Statement
4. What We Build — 4 capability pillars
5. Who We Serve — sector strip
6. Geographic Reach
7. Research Foundation callout
8. Company Capability Stats
9. CTA Block
10. Footer

---

## Section 01 — Navigation

**Component:** src/components/layout/Nav.tsx
**Design ref:** design-spec.md §07

**Content:**
```
Left:    [Eagle SVG] + "Uraan AI" (Space Grotesk 800)
Center:  Products  Hardware  Capabilities  Verticals
         Research  About  Investors
Right:   [Contact] button (primary)
```

**Behaviour:**
- Default: transparent bg, Slate Navy `#0F1623` links
- After 80px scroll: `rgba(240,242,240,0.92)` frosted linen
  + `backdrop-filter: blur(12px)`
  + `border-bottom: 1px solid rgba(216,220,216,0.6)`
- Active link: `border-bottom: 2px solid #C8D8E8`
- Contact button: bg `#0F1623`, text `#F0F2F0`
- Mobile: hamburger → Slate Navy full-screen overlay

**Animation:** Nav fades in on load (opacity 0→1, 400ms, delay 100ms)

---

## Section 02 — Hero

**Component:** src/components/sections/Hero.tsx
**Type:** Full Bleed Hero (design-spec.md §04 Type A)
**Height:** 100vh minimum

**Layout:**
```
[Full viewport — dark overlay on background image]
  [Content — bottom 40% viewport, left-aligned, max 720px]
    EYEBROW
    HEADLINE
    BODY
    CTA ROW
    SCROLL INDICATOR
  [/Content]
[/Viewport]
```

**Background:**
- Dark abstract aerial / satellite imagery
  (desaturated, cool-shifted — no identifiable locations)
- Overlay: `linear-gradient(to top,
  rgba(15,22,35,0.88) 0%,
  rgba(15,22,35,0.45) 55%,
  rgba(15,22,35,0.15) 100%)`
- Noise texture at 4% opacity over overlay

**Content:**
```
EYEBROW:   "Defense · Intelligence · Unmanned Systems"
           (11px Inter 500 uppercase — #C8D8E8 — 0.14em spacing)

HEADLINE:  "Command"
           "the Uncharted."
           (72px Space Grotesk 800 — #FFFFFF
            two lines, letter-spacing: -0.03em)

BODY:      "Uraan AI is a vertically integrated defense and
            intelligence technology company. We design, build,
            and deploy C4ISR systems, unmanned platforms, and
            hardware — every layer of the stack, entirely
            in-house."
           (18px Inter 400 — rgba(255,255,255,0.72) — max 560px)

CTA ROW:
  [Get in Touch]            [Explore Our Products →]
  bg #C8D8E8                Ghost — white border,
  text #0F1623              white text, transparent bg
  (primary accent)          → /products
```

**Scroll indicator:**
- 1px vertical line, 48px, Arctic White 40% opacity
- Chevron below
- Pulsing: opacity 1→0.3→1, 2s loop
- Disappears after 100px scroll

**Animation sequence (page load):**
```
0ms    Background fades in (fadeIn 1.0s)
200ms  Eyebrow slideRight (0.4s)
350ms  Headline line 1 fadeUp (0.7s)
450ms  Headline line 2 fadeUp (0.7s, delay 0.1s after line 1)
600ms  Body fadeUp (0.5s)
800ms  CTA row scaleUp (0.4s)
1000ms Scroll indicator fadeIn (0.3s)
```

**Mobile:** Headline 40px, body 16px, CTAs stacked full-width

---

## Section 03 — Mission Statement

**Component:** src/components/sections/MissionStatement.tsx
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Centered — max 840px]
  LABEL
  STATEMENT
  SUPPORTING TEXT
  RULE LINE
[/Centered]
```

**Content:**
```
LABEL:     "What We Are"
           (SectionLabel — muted — centered)

STATEMENT: "Not a drone company. Not a software vendor.
            A systems company."
           (56px Space Grotesk 800 — #0F1623 — centered
            letter-spacing: -0.025em — line-height: 1.1)

SUPPORT:   "Uraan AI designs, manufactures, and deploys
            vertically integrated command and control systems
            alongside unmanned aerial vehicles — with every
            layer of the stack built in-house. No third-party
            modules. No bolt-on integrations. No dependency
            on foreign export licenses."
           (18px Inter 400 — #5A6464 — centered — max 640px
            line-height: 1.75)

RULE:      120px wide, 1px, #D8DCD8 — centered
           scaleX 0→1 on scroll entry
```

**Animation:**
- Label: fadeUp 0.4s
- Statement: fadeUp 0.7s, delay 0.1s
- Support: fadeUp 0.5s, delay 0.25s
- Rule: scaleX 0→1, 0.8s, delay 0.4s

---

## Section 04 — What We Build

**Component:** src/components/sections/WhatWeBuild.tsx
**Background:** White `#FFFFFF`
**Padding:** 120px top and bottom

**Job:** Communicate the four capability pillars of Uraan AI
as a company — not products, not modules, not features.
The four pillars are what the company does at its core.

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE + BODY  (left-aligned, max 600px)
  [4-column pillar grid]
    [Pillar card × 4]
  [/4-column]
  CTA (left-aligned)
[/Max 1280px]
```

**Header:**
```
LABEL:    "What We Build"

HEADLINE: "The full stack.
           Every layer in-house."
          (40px Space Grotesk 700)

BODY:     "From airframes to AI — Uraan AI builds every
           component, every system, and every integration
           that makes C4ISR and unmanned operations possible.
           Nothing outsourced. Nothing dependent on a
           third party."
          (16px Inter 400 — max 560px)
```

**Pillar cards (4 — equal columns):**

Each pillar card anatomy:
```
[White card — border 1px #D8DCD8 — border-radius 12px]
[Top accent strip — 3px — pillar color]
[Padding: 28px]
  [Icon — 40px — pillar color]
  [Title — 20px Space Grotesk 700 — #0F1623 — mt 20px]
  [Body — 14px Inter 400 — #5A6464 — mt 10px — lh 1.6]
  [Link — "Learn more →" — 13px Inter 500 — pillar color
   appears on hover only]
[/Padding]
[/White card]
```

```
PILLAR 1 — C4ISR SYSTEMS
Color: #4A9FD4
Icon: [monitor / radar]
Title: "C4ISR Systems"
Body:  "Command, control, communications, computers,
        and intelligence — integrated into a single
        unified operational platform."
Link:  → /capabilities

PILLAR 2 — UAV PLATFORMS
Color: #00E87F
Icon: [drone / wind]
Title: "UAV Platforms"
Body:  "Full unmanned aerial vehicle design and
        manufacturing — airframes, payloads, datalinks,
        and ground control stations."
Link:  → /capabilities

PILLAR 3 — HARDWARE SYSTEMS
Color: #C8D8E8
Icon: [cpu / circuit]
Title: "Hardware Systems"
Body:  "Purpose-built ruggedized devices, handheld
        terminals, and communication hardware — designed
        to run our software and yours."
Link:  → /hardware

PILLAR 4 — INTELLIGENCE LAYER
Color: #9B6DFF
Icon: [brain / network]
Title: "Intelligence Layer"
Body:  "AI-native intelligence across every system —
        from tactical decision support to real-time
        data fusion and threat analysis."
Link:  → /capabilities
```

**Hover state on cards:**
- `translateY(-4px)` + shadow increase
- Top accent strip brightens slightly
- "Learn more →" link fades in

**CTA:**
```
[Explore What We Build →]
Text link → /capabilities
```

**Animation:**
- Header: fadeUp stagger
- Cards: staggerContainer — scaleUp + fadeUp, stagger 0.1s

---

## Section 05 — Who We Serve

**Component:** src/components/sections/WhoWeServe.tsx
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE (left-aligned)
  [Sector grid — 3 col × 2 row]
    [Sector card × 6 — abbreviated from full /verticals list]
  [/Sector grid]
  CTA (left-aligned)
[/Max 1280px]
```

**Header:**
```
LABEL:    "Who We Serve"

HEADLINE: "Defense-first.
           Not defense-only."
          (40px Space Grotesk 700)
```

**Sector cards (6 — abbreviated — full list on /verticals):**

Card anatomy — no card chrome, just icon + title + body:
```
[Icon — 28px — Slate Navy]
[Title — 16px Space Grotesk 500 — #0F1623 — mt 14px]
[Body — 14px Inter 400 — #5A6464 — mt 8px]
```

```
SECTOR 1: [shield] "Defense & Military"
  "Armed forces, border agencies, and intelligence
   organisations worldwide."

SECTOR 2: [building-2] "Government & Civil"
  "National and municipal government bodies,
   emergency management, and law enforcement."

SECTOR 3: [zap] "Critical Infrastructure"
  "Energy, water, transportation, and port
   authorities requiring persistent surveillance."

SECTOR 4: [lock] "Private Security"
  "Industrial facilities, private estates, oil
   and gas operations, and mining installations."

SECTOR 5: [map] "Border & Maritime"
  "Extended perimeter monitoring, coastal
   surveillance, and patrol coordination."

SECTOR 6: [search] "Search & Rescue"
  "Aerial search operations, thermal imaging,
   and disaster response coordination."
```

**CTA:**
```
[See All Industries We Serve →]
Text link → /verticals
```

**Animation:**
- Header: fadeUp stagger
- Cards: staggerContainer — fadeUp, stagger 0.08s

---

## Section 06 — Geographic Reach

**Component:** src/components/sections/GeographicReach.tsx
**Type:** Split Section (design-spec.md §04 Type B)
**Background:** White `#FFFFFF`
**Padding:** 120px top and bottom

**Layout:**
```
[Two column — 55/45 — max 1280px]
  Left (text):
    LABEL
    HEADLINE
    BODY
    REGION LIST
    NOTE

  Right (visual):
    WORLD MAP (SVG — simplified outline)
    Highlighted regions: South Asia, Middle East,
    Southeast Asia, rest of world in muted tone
[/Two column]
```

**Left content:**
```
LABEL:    "Where We Operate"

HEADLINE: "Built in Pakistan.
           Deployed worldwide."
          (40px Space Grotesk 700)

BODY:     "Uraan AI was founded in Pakistan with a
            singular thesis: South Asia and the broader
            emerging-market world deserves sovereign
            defense technology that does not depend on
            Western export licenses or foreign government
            approval. Our products are built here —
            and available everywhere."
          (16px Inter 400 — max 520px)

REGION LIST (4 items — icon + label + descriptor):

  [map-pin] Pakistan & South Asia
            "Our founding market and primary operations base"

  [map-pin] Middle East
            "Active expansion market — aligned defense
             technology needs"

  [map-pin] Southeast Asia
            "Philippines, Indonesia, Bangladesh and
             neighboring nations"

  [globe]   Global
            "Uraan AI products are available for deployment
             anywhere in the world"

NOTE:     "Our technology carries no export license
           restrictions from any foreign government."
          (13px Inter 500 — #0F1623 — border-left 3px #00E87F
           padding-left 14px — margin-top 28px)
```

**Right — World Map SVG:**
- Simplified world map SVG (outline only, no fills initially)
- South Asia: filled `rgba(200,216,232,0.5)` (Arctic White tint)
- Middle East: filled `rgba(200,216,232,0.35)`
- Southeast Asia: filled `rgba(200,216,232,0.25)`
- Rest of world: filled `rgba(15,22,35,0.04)` (near invisible)
- Region fills animate in on scroll entry, stagger 0.2s each
- No labels on the map — regions identified by left column list

**Animation:**
- Left: slideRight 0.6s
- Map: fadeIn 0.8s, then region fills scaleUp stagger

---

## Section 07 — Research Foundation

**Component:** src/components/sections/ResearchCallout.tsx
**Background:** Slate Navy `#0F1623`
**Padding:** 80px top and bottom

**Job:** One tight callout — signal that Uraan AI's products
are built on documented research, not just product instinct.
Pull the reader toward /research.

**Layout:**
```
[Full width — Slate Navy]
  [Two column — 60/40 — max 1280px]
    Left:
      LABEL
      HEADLINE
      BODY

    Right:
      RESEARCH AREA TAGS (pill list)
      CTA
  [/Two column]
[/Full width]
```

**Content:**
```
LABEL:    "Research Foundation"
          (Arctic White — muted)

HEADLINE: "Every product starts
           with research."
          (36px Space Grotesk 700 — White)

BODY:     "Uraan AI does not build from pitch decks.
           Every capability in our platform and hardware
           is backed by documented research — from
           geospatial intelligence to GPS-denied navigation
           to AI for tactical decision support."
          (15px Inter 400 — rgba(255,255,255,0.65) — max 460px)

RESEARCH TAGS (right column — pill grid):
  [Geospatial Intelligence]
  [UAV Autonomy]
  [Data Fusion]
  [GPS-Denied Navigation]
  [Tactical AI]
  [Encrypted Communications]
  (12px Inter 500 — bg rgba(255,255,255,0.08)
   border 1px rgba(255,255,255,0.15) — text white
   padding 6px 14px — border-radius 9999px)

CTA (right column, below tags):
  [Visit the Research Center →]
  → /research
  (text link — Arctic White #C8D8E8)
```

**Animation:**
- Left: slideRight 0.6s
- Tags: staggerContainer — fadeUp, stagger 0.06s
- CTA: fadeUp, delay 0.5s

---

## Section 08 — Company Capability Stats

**Component:** src/components/sections/CompanyStats.tsx
**Type:** Stats Bar — dark band (design-spec.md §04 Type D)

**Important:** These are COMPANY stats — not product feature counts.
They describe the organisation's capability and depth,
not specific product metrics.

**Background:** `#0A0D16` (slightly deeper than Slate Navy)
**Padding:** 80px top and bottom

**Layout:**
```
[Full width]
  LABEL + HEADLINE (centered, above stats)
  [4 stats — centered — max 1280px]
[/Full width]
```

**Header (above stat row):**
```
LABEL:    "The Organisation"
          (text-label — Arctic White — muted — centered)
```

**Stats (4):**
```
Stat 1:  "15+"
         "Years collective R&D experience"

Stat 2:  "8"
         "Defense & intelligence domains covered"

Stat 3:  "12+"
         "International standards implemented"

Stat 4:  "3"
         "Active research programs"
```

**Note:** These figures must be confirmed against real data
before launch. Replace with accurate numbers. The format
and animation remain — only values change.

**Stat anatomy:** identical to design-spec StatsBar pattern
- 64px Space Grotesk 800, White — count-up on scroll entry
- Dividers: 1px rgba(255,255,255,0.1)
- Label: 14px Inter 400 uppercase 0.1em — rgba(255,255,255,0.5)

**Animation:** fadeUp stagger, count-up on inView

---

## Section 09 — CTA Block

**Component:** src/components/sections/CTABlock.tsx
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Centered — max 640px]
  LABEL
  HEADLINE
  BODY
  PRIMARY BUTTON
  SECONDARY LINK
[/Centered]
```

**Content:**
```
LABEL:    "Get Started"
          (SectionLabel — muted — centered)

HEADLINE: "Ready to talk?"
          (48px Space Grotesk 800 — #0F1623 — centered)

BODY:     "Whether you represent a defense organisation,
           a government body, a private enterprise, or
           an investment firm — we would like to hear
           from you."
          (16px Inter 400 — #5A6464 — centered — max 480px)

PRIMARY:  [Get in Touch]
          → /contact
          bg: #0F1623  text: #F0F2F0
          hover: bg #141D2E, translateY(-1px)

SECONDARY: "Explore our products →"
           → /products
           (text link — #5A6464 — underline on hover)
```

**Animation:**
- All content: fadeUp stagger 0.1s
- Button: scaleUp 0.4s, delay 0.35s

---

## Section 10 — Footer

**Component:** src/components/layout/Footer.tsx
**Background:** `#0A0D16`
**Padding:** 80px top, 40px bottom

**Content:**
```
Col 1 — Brand:
  [Eagle SVG — white — 32px height]
  "Uraan AI"  (Space Grotesk 700 — white — 14px)
  "Command the Uncharted."
  (Inter 400 — rgba(255,255,255,0.4) — 12px — italic)
  [Social icons — LinkedIn, Twitter/X — white 60% opacity]

Col 2 — Products:
  Label: "PRODUCTS"
  Products Overview    → /products
  ENGAGE Platform      → /products/engage
  Hardware Systems     → /hardware

Col 3 — Company:
  Label: "COMPANY"
  About                → /about
  Capabilities         → /capabilities
  Technology           → /technology
  Research             → /research

Col 4 — Connect:
  Label: "CONNECT"
  Verticals            → /verticals
  Investors            → /investors
  Contact              → /contact
  Careers              → /careers

Bottom bar:
  © 2026 Uraan AI. All rights reserved.
  Privacy Policy · Terms of Use
```

**Link styling:**
- Default: rgba(255,255,255,0.5) — 13px Inter 400
- Hover: rgba(255,255,255,0.9) — 150ms transition
- Line-height: 2.2

**Animation:** staggerContainer — each column fadeUp, stagger 0.08s

---

## SEO Metadata

```tsx
export const metadata = {
  title: 'Uraan AI — Command the Uncharted',
  description:
    'Uraan AI is a vertically integrated defense and intelligence ' +
    'technology company — building C4ISR systems, UAV platforms, ' +
    'and hardware entirely in-house for global deployment.',
  openGraph: {
    title: 'Uraan AI — Command the Uncharted',
    description: 'South Asia\'s sovereign defense technology company.',
    url: 'https://uraanai.com',
    siteName: 'Uraan AI',
    images: [{ url: '/brand/og-image.png', width: 1200, height: 630 }],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Uraan AI — Command the Uncharted',
    images: ['/brand/og-image.png'],
  },
}
```

---

## Implementation Notes for Claude Code

1. Build each section as an independent component in
   `src/components/sections/`
2. Import animation variants from `src/lib/animation.ts`
3. Wrap every animated element in `<ScrollReveal>` component
4. World map: use a simplified SVG world map — source from
   `https://unpkg.com/world-atlas@2/countries-110m.json`
   and render with d3 or as a static SVG
5. Company stats: confirm numbers with Awais before build —
   use placeholder values during development
6. Pillar card "Learn more" links appear on hover only —
   use CSS `opacity: 0` default, `opacity: 1` on card hover
7. Hero background: `/public/images/hero-bg.jpg` — dark
   aerial placeholder until real image is sourced
8. Geographic map region highlights: build as a separate
   component `src/components/ui/WorldMap.tsx`
9. Research tags in Section 07: non-clickable pills —
   visual only, no links
10. CTA Block in Section 09 uses light mode button style
    (dark bg, light text) — opposite to ENGAGE page CTA Block

---

*Uraan AI Homepage Specification v2.0 — specs/homepage-spec.md*
*Replaces v1.0 — ENGAGE showcase removed, company-first structure.*
