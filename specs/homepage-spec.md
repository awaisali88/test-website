# Uraan AI — Homepage Specification
**Version 1.0 — April 2026**
*specs/homepage-spec.md*

---

## Page Overview

**Route:** /
**File:** src/app/page.tsx
**Mode:** Light — Tactical Linen base (#F0F2F0)
**Job:** Make any visitor — investor, procurement officer, government
client, or press — immediately understand that Uraan AI is a serious,
full-stack defense technology company. Not a drone startup. Not a
software vendor. A systems company.

**Page sections (in order):**
1. Navigation
2. Hero
3. Positioning Statement
4. ENGAGE Platform Preview
5. Stats Bar
6. Capabilities Strip
7. Client Verticals
8. Competitive Positioning
9. CTA Block
10. Footer

---

## Section 01 — Navigation

**Component:** src/components/layout/Nav.tsx
**Design ref:** design-spec.md §07

**Content:**
```
Left:   [Eagle SVG monogram] + "Uraan AI" wordmark (Space Grotesk 800)
Center: Products  Capabilities  Verticals  Technology  Investors
Right:  [Contact] button (primary)
```

**Behaviour:**
- Default state: transparent background, Slate Navy `#0F1623` logo and links
- After scrolling 80px: frosted linen background
  `rgba(240,242,240,0.92)` + `backdrop-filter: blur(12px)`
  + `border-bottom: 1px solid rgba(216,220,216,0.6)`
- Active page link: `border-bottom: 2px solid #C8D8E8` (Arctic White)
- "Contact" button: primary dark style — bg `#0F1623`, text `#F0F2F0`
- Mobile: hamburger → full-screen Slate Navy overlay

**Animation:** Nav fades in on page load (opacity 0→1, 400ms, delay 100ms)

---

## Section 02 — Hero

**Component:** src/components/sections/Hero.tsx
**Type:** Full Bleed Hero (design-spec.md §04 Type A)
**Height:** 100vh minimum

**Layout:**
```
[Full viewport — dark overlay on background]
  [Content — bottom 40% of viewport, left-aligned, max 720px]
    LABEL
    HEADLINE (Display — 72px Space Grotesk 800)
    BODY
    CTA ROW
    SCROLL INDICATOR
  [/Content]
[/Full viewport]
```

**Background:**
- Dark abstract aerial / satellite imagery (desaturated, cool-shifted)
- Overlay: `linear-gradient(to top, rgba(15,22,35,0.85) 0%,
  rgba(15,22,35,0.4) 60%, rgba(15,22,35,0.2) 100%)`
- Subtle noise texture overlay at 4% opacity

**Content:**
```
LABEL:     "C4ISR · UAV Systems · Battle Management"
           (11px Inter 500 uppercase — Arctic White #C8D8E8)

HEADLINE:  "Command"
           "the Uncharted."
           (72px Space Grotesk 800 — White #FFFFFF)
           (split across two lines deliberately)

BODY:      "Uraan AI builds the full stack — from airframes and
            onboard electronics to mission control software and
            command-and-control platforms. Everything in-house.
            Everything integrated."
           (18px Inter 400 — rgba(255,255,255,0.75) — max 560px width)

CTA ROW:   [Get in Touch]          [Learn About ENGAGE →]
            Primary dark btn        Ghost btn (white border,
            (bg #C8D8E8,            white text, transparent bg)
            text #0F1623)
```

**Scroll Indicator:**
- Thin vertical line (1px, 48px tall, Arctic White 40% opacity)
- Small downward chevron below
- Pulsing opacity animation: `1 → 0.3 → 1`, 2s loop
- Disappears after user scrolls 100px

**Animation sequence (on page load):**
```
0ms    Background fades in (fadeIn 1.0s)
200ms  Label slides up (fadeUp 0.5s)
350ms  Headline line 1 slides up (fadeUp 0.7s)
450ms  Headline line 2 slides up (fadeUp 0.7s, delay 0.1s)
600ms  Body slides up (fadeUp 0.5s)
800ms  CTA row slides up + scaleUp (0.4s)
1000ms Scroll indicator fades in (fadeIn 0.3s)
```

**Mobile adjustments:**
- Headline: 40px on mobile, 56px on tablet
- Body: 16px
- CTA row: stacked vertically, full width buttons
- Content: centered on mobile

---

## Section 03 — Positioning Statement

**Component:** src/components/sections/PositioningStatement.tsx
**Type:** Editorial — full width, centered
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Centered — max 800px]
  LABEL
  LARGE STATEMENT
  SUPPORTING TEXT
  RULE LINE
[/Centered]
```

**Content:**
```
LABEL:     "What We Are"
           (SectionLabel component — muted)

STATEMENT: "Not a drone company. Not a software vendor.
            A systems company."
           (56px Space Grotesk 800 — Slate Navy #0F1623)
           (center-aligned — exception to the no-center rule
            because this is a deliberate editorial moment)

SUPPORT:   "Uraan AI designs, manufactures, and deploys vertically
            integrated C4I systems and unmanned aerial vehicles —
            every layer of the stack built in-house. No third-party
            modules. No bolt-on integrations. No dependency on
            Western export licenses."
           (18px Inter 400 — secondary text #5A6464 — max 640px)
           (center-aligned)

RULE:      Horizontal rule below — 120px wide, 1px, #D8DCD8
           animates from scaleX 0→1 on scroll entry
```

**Animation:**
- Label: fadeUp, 0.4s
- Statement: fadeUp, 0.7s, delay 0.1s
- Support text: fadeUp, 0.5s, delay 0.25s
- Rule: scaleX 0→1, 0.8s, delay 0.4s

---

## Section 04 — ENGAGE Platform Preview

**Component:** src/components/sections/EngagePreview.tsx
**Type:** Split Section alternating (design-spec.md §04 Type B)
**Background:** White `#FFFFFF`
**Padding:** 120px top and bottom

**Layout:**
```
[Two column — 50/50 — max 1280px]
  Left (text):
    LABEL
    HEADLINE
    BODY
    MODULE TAGS
    CTA

  Right (visual):
    ENGAGE UI MOCKUP
    (dark-chrome device frame, slight perspective)
[/Two column]
```

**Content:**
```
LABEL:    "Flagship Platform"

HEADLINE: "ENGAGE — Enhanced Network for Global
           Awareness and Guided Engagements."
          (40px Space Grotesk 700)

BODY:     "A modular C4ISR platform designed for defense,
           government, and commercial operations. Complete
           command, control, communications, intelligence,
           and UAV mission management — from a single,
           unified interface."
          (16px Inter 400)

MODULE TAGS (horizontal pill row — non-clickable):
  [Command]  [Eyes]  [Terra]  [Horizon]  [Shield]  [Intel]
  (12px Inter 500 — bg: rgba(15,22,35,0.06) — text: #0F1623)
  (8px 14px padding — border-radius: 9999px)

CTA:      [Learn About ENGAGE →]
          Internal link → /products/engage
          (text link style — no button chrome — Slate Navy with
           underline on hover)
```

**Visual (right column):**
- ENGAGE dashboard screenshot in a dark laptop/monitor frame
- Frame: `#1A1A2E` border, `border-radius: 12px`
- Slight 3D perspective tilt: `perspective(1200px) rotateY(-8deg)`
- Drop shadow: `0 40px 80px rgba(15,22,35,0.2)`
- On scroll: tilt reduces from -8deg → 0deg as section enters viewport
  (useTransform on scrollYProgress)

**Animation:**
- Left column: slideRight (from left), 0.6s
- Right column (mockup): slideLeft (from right), 0.6s, delay 0.15s
- Module tags: staggerContainer, each tag fadeUp, stagger 0.06s

---

## Section 05 — Stats Bar

**Component:** src/components/sections/StatsBar.tsx
**Type:** Full-width dark band (design-spec.md §04 Type D)
**Background:** Slate Navy `#0F1623`
**Padding:** 80px top and bottom

**Layout:**
```
[Full width — Slate Navy]
  [4 stats — centered — max 1280px — equal columns]
    [Stat] [Stat] [Stat] [Stat]
  [/4 stats]
[/Full width]
```

**Stats content:**
```
Stat 1:  "480+"
         "Platform Features"

Stat 2:  "13"
         "Capability Modules"

Stat 3:  "184"
         "AI Features"

Stat 4:  "4"
         "Mission Workflows"
```

**Stat component anatomy:**
```
NUMBER:  64px Space Grotesk 800 — White #FFFFFF
         Count-up animation from 0 on scroll entry
SUFFIX:  "+" where applicable — same size, Arctic White #C8D8E8
LABEL:   14px Inter 400 uppercase 0.1em — rgba(255,255,255,0.5)
         Fades in after number reaches final value (delay 0.3s)
```

**Dividers between stats:**
- Vertical rule `1px solid rgba(255,255,255,0.1)` between each stat
- Hidden on mobile (stats stack 2x2)

**Animation:**
- All 4 stats enter together: fadeUp 0.5s
- Count-up starts: 800ms ease-out, triggers on inView
- Stagger between stat count-ups: 0.12s

---

## Section 06 — Capabilities Strip

**Component:** src/components/sections/CapabilitiesStrip.tsx
**Type:** Feature Grid (design-spec.md §04 Type C)
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE (left-aligned)
  BODY (left-aligned, max 560px)
  [3-column grid]
    [Capability cell × 6]
  [/3-column grid]
  CTA row (left-aligned)
[/Max 1280px]
```

**Header content:**
```
LABEL:    "What We Build"

HEADLINE: "The full stack.
           Nothing outsourced."
          (40px Space Grotesk 700)

BODY:     "Hardware, firmware, software, platform — designed,
           manufactured, and deployed by Uraan AI. Every layer
           purpose-built. Every integration owned."
          (16px Inter 400 — max 560px)
```

**Capability cells (6 total — 3 col × 2 row):**
```
Cell 1:  [Icon: tower/signal]
         "Command & Control"
         "Centralized mission command with real-time
          operational authority"

Cell 2:  [Icon: satellite/radar]
         "Intelligence & ISR"
         "Data fusion, sensor integration, and real-time
          surveillance overlays"

Cell 3:  [Icon: drone/uav]
         "UAV Systems"
         "Full aircraft design — airframes, propulsion,
          payloads, and ground control"

Cell 4:  [Icon: map/globe]
         "Battle Visualization"
         "2D and 3D tactical mapping with NATO-standard
          military symbology"

Cell 5:  [Icon: shield/radar]
         "Air & Missile Defense"
         "Integrated IAMD — radar, tracking, weapon-target
          pairing, and threat assessment"

Cell 6:  [Icon: cpu/brain]
         "AI Intelligence Layer"
         "184 AI features embedded across every module —
          not bolted on"
```

**Cell anatomy (no card chrome):**
```
[Icon — 32px — Slate Navy — Lucide outline style]
[Title — 16px Space Grotesk 500 — Slate Navy — margin-top 16px]
[Body — 14px Inter 400 — secondary #5A6464 — margin-top 8px]
```

**CTA:**
```
[Explore All Capabilities →]
Link → /capabilities (text link, no button chrome)
```

**Animation:**
- Label + Headline: fadeUp, stagger 0.1s
- Body: fadeUp, delay 0.2s
- Grid: staggerContainer — each cell fadeUp, stagger 0.08s

---

## Section 07 — Client Verticals

**Component:** src/components/sections/Verticals.tsx
**Type:** Horizontal scroll strip (design-spec.md §06)
**Background:** White `#FFFFFF`
**Padding:** 120px top, 80px bottom

**Layout:**
```
[Max 1280px centered — header]
  LABEL + HEADLINE (left-aligned)

[Full width — horizontal scroll container]
  [Vertical card × 7 — horizontal strip]

[Max 1280px centered — footer]
  CTA
```

**Header content:**
```
LABEL:    "Who We Serve"

HEADLINE: "One platform.
           Every mission."
          (40px Space Grotesk 700)
```

**Vertical cards (7 total — horizontal scroll):**
Each card: 280px wide, full height of container (~320px)

```
Card 1 — DEFENSE & MILITARY (featured — slightly taller)
  Background: Slate Navy #0F1623
  Icon: [shield]
  Title: "Defense & Military" (White)
  Body:  "Full C4ISR, battle management, UAV operations,
          and mission planning for defense forces."
         (Arctic White, muted)
  Badge: "PRIMARY" (Arctic White badge)

Card 2 — BORDER MANAGEMENT
  Background: White, border 1px #D8DCD8
  Icon: [map-pin]
  Title: "Border Management"
  Body:  "Surveillance, intrusion detection, and patrol
          coordination across extended perimeters."

Card 3 — MUNICIPAL GOVERNMENT
  Icon: [building]
  Title: "Municipal Government"
  Body:  "Urban surveillance, infrastructure monitoring,
          and emergency coordination."

Card 4 — AGRICULTURE
  Icon: [leaf]
  Title: "Agriculture"
  Body:  "Precision farming, crop surveillance, and
          large-area geospatial mapping."

Card 5 — SEARCH & RESCUE
  Icon: [search]
  Title: "Search & Rescue"
  Body:  "Aerial search, thermal imaging, and ground
          team coordination in critical operations."

Card 6 — LOGISTICS & DELIVERY
  Icon: [package]
  Title: "Logistics & Delivery"
  Body:  "Military supply drops and commercial last-mile
          delivery via autonomous UAV."

Card 7 — ENTERPRISE
  Icon: [briefcase]
  Title: "Private Enterprise"
  Body:  "Custom module selection for any organisation
          needing ISR or C2 capabilities."
```

**Scroll behaviour:**
- Cards scroll horizontally as user scrolls vertically
- Driven by `useScroll` on section container
- `useTransform(scrollYProgress, [0, 1], ['0%', '-55%'])`
- On mobile: native horizontal swipe scroll

**Animation:**
- Header: fadeUp on scroll entry
- Cards: staggerContainer as strip enters view
  Each card: fadeUp, stagger 0.07s

**CTA:**
```
[Explore All Verticals →]
Link → /verticals
```

---

## Section 08 — Competitive Positioning

**Component:** src/components/sections/Positioning.tsx
**Type:** Split Section (design-spec.md §04 Type B)
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Two column — 45/55 — max 1280px]
  Left (text):
    LABEL
    HEADLINE
    BODY
    COMPARISON POINTS (3 rows)
    CTA

  Right (visual):
    POSITIONING DIAGRAM
[/Two column]
```

**Content:**
```
LABEL:    "Why Uraan AI"

HEADLINE: "The sovereign alternative."
          (40px Space Grotesk 700)

BODY:     "Western defense platforms require export licenses,
           third-party integrations, and foreign dependency.
           Uraan AI is built in Pakistan, for South Asian
           operators — sovereign, self-contained, and purpose-
           built for this region."
          (16px Inter 400)

COMPARISON POINTS (3 rows — icon + label + description):

  Row 1:  [checkmark icon — Signal Green]
          "Vertically integrated"
          "Hardware to platform — every layer in-house.
           No vendor lock-in, no integration risk."

  Row 2:  [checkmark icon — Signal Green]
          "No export license dependency"
          "Built in Pakistan. Deployed in Pakistan.
           No foreign government approval required."

  Row 3:  [checkmark icon — Signal Green]
          "AI-native, not AI-added"
          "184 AI features embedded across every module
           from the ground up — not retrofitted."
```

**Visual (right column):**
- Clean diagram: concentric positioning graphic
- Center label: "Uraan AI"
- Inner ring labels: "Hardware" "Firmware" "Software" "Platform"
- Outer ring labels: competitor category names only
  (no competitor logos — "Western C4ISR" "UAV Manufacturers"
  "BMS Software" "Regional Defense R&D")
- Diagram: SVG, rendered as React component
- Colors: Slate Navy rings, Arctic White labels, Signal Green center dot

**Animation:**
- Left column: slideRight, 0.6s
- Right diagram: fadeIn, 0.8s, delay 0.2s — then rings
  animate scaleX 0→1 sequentially (stagger 0.15s per ring)

---

## Section 09 — CTA Block

**Component:** src/components/sections/CTABlock.tsx
**Type:** Full-Width CTA (design-spec.md §04 Type F)
**Background:** Slate Navy `#0F1623`
**Padding:** 120px top and bottom

**Layout:**
```
[Full width — Slate Navy]
  [Centered — max 640px]
    LABEL
    HEADLINE
    BODY
    CTA BUTTON
    SECONDARY LINK
  [/Centered]
[/Full width]
```

**Content:**
```
LABEL:    "Get Started"
          (Arctic White — muted)

HEADLINE: "Ready to command
           the uncharted?"
          (48px Space Grotesk 800 — White)
          (center-aligned)

BODY:     "ENGAGE access is granted by approval only.
           Reach out to begin a conversation."
          (16px Inter 400 — rgba(255,255,255,0.6))
          (center-aligned)

PRIMARY:  [Get in Touch]
          → /contact
          bg: #C8D8E8  text: #0F1623
          (primary accent button)

SECONDARY: "Learn about ENGAGE →"
           → /products/engage
           (text link — Arctic White — no button chrome)
```

**Background detail:**
- Same subtle noise texture as hero (4% opacity)
- No photography — solid Slate Navy with texture only

**Animation:**
- All content: fadeUp, stagger 0.1s between elements
- Button: scaleUp, 0.4s, delay 0.4s
- On button hover: translateY(-2px) + glow
  `box-shadow: 0 8px 24px rgba(200,216,232,0.2)`

---

## Section 10 — Footer

**Component:** src/components/layout/Footer.tsx
**Background:** `#0A0D16` (slightly deeper than Slate Navy)
**Padding:** 80px top, 40px bottom

**Layout:**
```
[Max 1280px centered]
  [4 columns — top section]
    Col 1: Logo + tagline + social
    Col 2: Products links
    Col 3: Company links
    Col 4: Connect links

  [Divider — 1px solid rgba(255,255,255,0.08)]

  [Bottom bar — 2 column]
    Left:  "© 2026 Uraan AI. All rights reserved."
    Right: Privacy Policy  ·  Terms of Use
[/Max 1280px]
```

**Column content:**
```
Col 1 — Brand:
  [Eagle SVG — white — 32px height]
  "Uraan AI"  (Space Grotesk 700 — white — 14px)
  "Command the Uncharted."
  (Inter 400 — rgba(255,255,255,0.4) — 12px — italic)
  [margin-top: 24px]
  Social icons (LinkedIn, Twitter/X) — white 60% opacity
  Hover: 100% opacity

Col 2 — Products:
  Label: "PRODUCTS"  (text-label component — muted)
  Links:
    Products Overview  → /products
    ENGAGE Platform    → /products/engage

Col 3 — Company:
  Label: "COMPANY"
  Links:
    About             → /about
    Capabilities      → /capabilities
    Technology        → /technology
    Verticals         → /verticals

Col 4 — Connect:
  Label: "CONNECT"
  Links:
    Investors         → /investors
    Contact           → /contact
    Careers           → /careers
```

**Link styling:**
- Default: `rgba(255,255,255,0.5)` — 13px Inter 400
- Hover: `rgba(255,255,255,0.9)` — transition 150ms
- Line-height: 2.2 (generous vertical spacing between links)

**Animation:**
- Footer animates on scroll entry: staggerContainer
- Each column: fadeUp, stagger 0.08s

---

## SEO Metadata

```tsx
// src/app/page.tsx

export const metadata = {
  title: 'Uraan AI — Command the Uncharted',
  description: 'Uraan AI is South Asia\'s full-stack defense technology
    company. We build C4ISR systems, UAV platforms, and the ENGAGE
    battle management platform — entirely in-house.',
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

1. Build sections as independent components in `src/components/sections/`
2. Import animation variants from `src/lib/animation.ts`
3. Wrap every animated element in `<ScrollReveal>` component
4. Stats use `<CountUp>` component — values passed as props
5. Hero background image: use placeholder dark abstract image until
   real photography is sourced — name it `/public/images/hero-bg.jpg`
6. ENGAGE mockup screenshot: use a dark placeholder panel until real
   screenshot is provided — name it `/public/images/engage-mockup.jpg`
7. All icons from Lucide React — `import { Shield, Cpu, Map } from 'lucide-react'`
8. Positioning diagram: build as inline SVG React component at
   `src/components/ui/PositioningDiagram.tsx`
9. Vertical cards horizontal scroll: use CSS `overflow-x: hidden` on
   outer container, Framer Motion `x` transform on inner strip
10. Test all scroll animations at 0.5x scroll speed in DevTools

---

*Uraan AI Homepage Specification v1.0 — specs/homepage-spec.md*
*Next: specs/engage-spec.md*