# Uraan AI — Investors Page Specification
**Version 1.1 — April 2026**
*specs/investors-spec.md*

---

## Page Overview

**Route:** /investors
**File:** src/app/investors/page.tsx
**Mode:** Light — Tactical Linen base (#F0F2F0)
**Job:** Make a qualified investor stop and request a conversation.
Communicate the scale of the opportunity, the depth of execution,
and the selectivity of access — without pitching, without asking,
and without revealing anything sensitive.

**Tone:** Established. Institutional. Selective.
We are not fundraising publicly. We are presenting a serious
opportunity to serious investors.

**Market framing:** Global. Uraan AI products are available
worldwide. South Asia, Middle East, and Southeast Asia are the
founding and priority markets — but the addressable opportunity
is the global defense and security technology market.
Do not use specific regional market size figures unless they are
sourced and defensible. Frame around the structural gap
(no sovereign alternative exists) rather than a dollar figure.

**Critical rules:**
- No funding amount mentioned anywhere on the page
- No public pitch deck link
- No valuation discussion
- No "we are raising" language
- Single CTA — "Request an Introduction" → /contact/investor
- No specific market size figures unless sourced
- Every word must pass: "Would a serious fund manager find this credible?"

**Page sections (in order):**
1. Navigation (shared)
2. Page Hero
3. The Market Opportunity
4. What We Are Building
5. The Moat
6. Comparable Outcomes
7. Contact IR
8. Footer (shared)

---

## Section 01 — Page Hero

**Component:** src/components/sections/investors/InvestorsHero.tsx
**Type:** Restrained — NOT a full-bleed dark hero
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 160px top, 80px bottom

**This page does NOT use a dark hero.**
The light treatment signals institutional credibility —
like an investor relations page at a listed company,
not a startup fundraising landing page.

**Layout:**
```
[Max 1280px centered]
  [Two column — 60/40]
    Left:
      EYEBROW
      HEADLINE
      BODY

    Right:
      KEY FACT BLOCK
  [/Two column]
  [Rule line — full width]
[/Max 1280px]
```

**Left column content:**
```
EYEBROW:  "Investor Relations"
          (11px Inter 500 uppercase — muted #8A9494 — 0.12em)

HEADLINE: "The sovereign defense
           technology opportunity."
          (56px Space Grotesk 800 — Slate Navy #0F1623
           letter-spacing: -0.025em)

BODY:     "Uraan AI is building the full-stack sovereign
           defense technology platform for South Asia,
           the Middle East, and global emerging markets —
           the first vertically integrated C4ISR and
           unmanned systems company in the region.

           We build everything in-house. We depend on
           no foreign vendor, no export license, and no
           third-party integration. What we build, we own.
           And we can sell it anywhere in the world."
          (18px Inter 400 — secondary #5A6464 — max 540px
           line-height: 1.75)
```

**Right column — Key Fact Block:**
```
[White card — border 1px #D8DCD8 — border-radius 12px]
[Padding: 32px]

  Fact 1:
    "Zero"
    (40px Space Grotesk 800 — Slate Navy)
    "Sovereign C4ISR platforms in South Asia or the Middle East"
    (13px Inter 400 — muted)

  [Divider — 1px #D8DCD8]

  Fact 2:
    "First"
    (40px Space Grotesk 800 — Slate Navy)
    "Vertically integrated defense tech company in the region"
    (13px Inter 400 — muted)

  [Divider — 1px #D8DCD8]

  Fact 3:
    "Global"
    (40px Space Grotesk 800 — Slate Navy)
    "No export restrictions on any Uraan AI product"
    (13px Inter 400 — muted)

[/White card]
```

**Rule line below:** full width, 1px #D8DCD8, animates scaleX 0→1

**Animation:**
- Left column: slideRight, 0.6s
- Right card: slideLeft, 0.6s, delay 0.15s
- Key numbers: count-up on entry (except "Zero" and "First" — text only)
- Rule: scaleX 0→1, 0.8s, delay 0.4s

---

## Section 02 — The Market Opportunity

**Component:** src/components/sections/investors/MarketOpportunity.tsx
**Background:** White `#FFFFFF`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE + BODY  (left-aligned)
  [3-column opportunity grid]
    [Opportunity card × 3]
  [/3-column grid]
  [Full-width callout strip]
[/Max 1280px]
```

**Header:**
```
LABEL:    "The Opportunity"

HEADLINE: "A market underserved
           by design."
          (40px Space Grotesk 700)

BODY:     "The global defense and security technology market
           is one of the largest in the world — yet vast
           portions of it remain entirely dependent on Western
           systems that carry export restrictions, foreign
           policy conditions, and years-long procurement cycles.
           South Asia, the Middle East, and Southeast Asia
           collectively represent hundreds of millions of people
           and dozens of governments with urgent, unmet defense
           technology needs. That structural gap is the
           opportunity."
          (16px Inter 400 — max 620px)
```

**Opportunity cards (3 — equal columns):**

Card anatomy:
```
[White card — border 1px #D8DCD8 — border-radius 12px — padding 32px]
  [Scale word — 48px Space Grotesk 800 — Slate Navy]
  [Label — 12px Inter 500 uppercase 0.1em — muted — margin-top 4px]
  [Divider — 1px #D8DCD8 — margin 20px 0]
  [Explanation — 14px Inter 400 — secondary — line-height 1.6]
[/White card]
```

```
CARD 1:
  Word:    "Zero"
  Label:   "Sovereign C4ISR vendors in South Asia or Middle East"
  Body:    "Every C4ISR system currently deployed across
            South Asia and the Middle East is imported —
            from the US, UK, France, Turkey, or China.
            No regional sovereign alternative exists. Until now."

CARD 2:
  Word:    "None"
  Label:   "Regional alternatives free of export restrictions"
  Body:    "Western defense technology vendors operate
            under ITAR, EAR, and foreign policy constraints
            that limit or block sales to large portions of
            the very markets that need this technology most.
            Uraan AI carries no such restrictions."

CARD 3:
  Word:    "First"
  Label:   "Full-stack sovereign defense tech in the region"
  Body:    "Hardware, firmware, software, and platform —
            all built in-house, in Pakistan, with no
            dependency on any foreign component, vendor,
            or government approval. This is the first
            company of this kind in the region."
```

**Full-width callout strip:**
```
[bg: #0F1623 — full width — padding 48px]
  [Centered — max 800px]
    "The Baykar model — a single country building
     sovereign drone and C4I technology — created a
     multi-billion dollar company and changed the
     geopolitics of three active conflicts.
     South Asia and the Middle East have no Baykar.
     Not yet."
    (20px Space Grotesk 500 — White — centered
     letter-spacing: -0.01em — line-height: 1.5)

    "Uraan AI is building that platform."
    (14px Inter 400 — Arctic White #C8D8E8 — centered
     margin-top: 16px)
  [/Centered]
[/bg]
```

**Animation:**
- Header: fadeUp stagger
- Cards: staggerContainer — scaleUp + fadeUp, stagger 0.12s
- Callout strip: fadeUp, 0.6s

---

## Section 03 — What We Are Building

**Component:** src/components/sections/investors/WhatWeAreBuildng.tsx
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  [Two column — 50/50]
    Left (text):
      LABEL
      HEADLINE
      BODY
      BUILD STAGE INDICATOR

    Right (visual):
      STACK DIAGRAM
  [/Two column]
[/Max 1280px]
```

**Left column content:**
```
LABEL:    "What We Are Building"

HEADLINE: "The full stack.
           All in-house."
          (40px Space Grotesk 700)

BODY:     "Uraan AI is not a drone manufacturer that added
           software. It is not a software company that
           contracted hardware. It is a vertically integrated
           systems company — building from the airframe up
           to the AI intelligence layer, entirely in-house.

           This is the same model that made Baykar, Anduril,
           and Leonardo defensible businesses. The difference
           is that Uraan AI is building it for a market those
           companies cannot legally serve."
          (16px Inter 400 — max 520px — line-height 1.7)
```

**Build Stage Indicator:**
```
[Below body text — margin-top: 40px]

Label: "PLATFORM BUILD STAGE"
       (text-label component)

[6-phase progress bar]

Phase 1: [filled — Signal Green]    "Foundation"
Phase 2: [filled — Signal Green]    "Core Platform"
Phase 3: [filled — Signal Green]    "ENGAGE Modules"
Phase 4: [active — Arctic White]    "Integration & Testing"
Phase 5: [upcoming — muted border]  "Deployment"
Phase 6: [upcoming — muted border]  "Scale"

Each phase: circle dot + label below
Connected by horizontal line
Active phase dot pulses (opacity 1→0.5→1, 2s loop)
```

**Right column — Stack Diagram:**
Vertical stack diagram — 5 layers, bottom to top:

```
[Stack — 5 layers stacked vertically]

Layer 5 (top):    [AI INTELLIGENCE LAYER]
                  bg: #9B6DFF20  border: #9B6DFF
                  text: #9B6DFF
                  "ENGAGE Intel — 184 AI features"

Layer 4:          [MISSION CONTROL PLATFORM]
                  bg: #C8D8E820  border: #C8D8E8
                  text: #0F1623
                  "ENGAGE — C4ISR Platform"

Layer 3:          [SOFTWARE & FIRMWARE]
                  bg: #4A9FD420  border: #4A9FD4
                  text: #4A9FD4
                  "Mission software, GCS, embedded firmware"

Layer 2:          [COMMUNICATION SYSTEMS]
                  bg: #00E87F20  border: #00E87F
                  text: #00E87F
                  "Datalinks, radios, encryption, networking"

Layer 1 (base):   [HARDWARE]
                  bg: #0F162320  border: #0F1623
                  text: #0F1623
                  "Airframes, propulsion, payloads, electronics"
```

Each layer:
```
[Full width — padding 16px 24px — border-radius 8px
 border-left: 4px solid — accent color]
  [Layer label — 13px Space Grotesk 700]
  [Description — 12px Inter 400 — muted]
```

Arrow pointing up between layers:
```
↑ (12px — muted color)
```

Layer stagger animation: each layer slides up and fades in,
bottom to top, stagger 0.12s — giving the impression
the stack is being built in real time.

**Animation:**
- Left column: slideRight, 0.6s
- Build stage indicator: each phase dot fills left to right on entry
- Stack layers: slideLeft + fadeUp, stagger 0.12s bottom→top

---

## Section 04 — The Moat

**Component:** src/components/sections/investors/TheMoat.tsx
**Background:** White `#FFFFFF`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE  (centered)
  BODY  (centered — max 640px)
  [Moat grid — 3 columns]
    [Moat card × 3]
  [/Moat grid]
[/Max 1280px]
```

**Header (centered):**
```
LABEL:    "Competitive Advantage"

HEADLINE: "The moat."
          (40px Space Grotesk 700 — centered)

BODY:     "Three structural advantages that compound over
           time and are difficult — not merely expensive —
           for competitors to replicate."
          (16px Inter 400 — centered — max 560px)
```

**Moat cards (3 — equal columns):**

Card anatomy:
```
[White card — border 1px #D8DCD8 — border-radius 12px]
[Top bar — 4px — accent color]
[Padding: 32px]
  [Icon — 32px]
  [Title — 20px Space Grotesk 700 — margin-top 20px]
  [Body — 14px Inter 400 — secondary — margin-top 12px
   line-height: 1.6]
  [Sub-points — 3 items — icon + text — margin-top 20px]
[/Padding]
[/White card]
```

```
CARD 1 — VERTICAL INTEGRATION
Top bar: #4A9FD4
Icon: [layers]
Title: "Vertical integration"
Body:  "Uraan AI designs, manufactures, and maintains
        every layer of the stack. No third-party dependency
        means no integration risk, no vendor lock-in, and
        no single point of failure outside our control."
Sub-points:
  · Hardware to AI — all in-house
  · No export license dependency on any component
  · Faster iteration than multi-vendor systems

CARD 2 — REGIONAL SOVEREIGNTY
Top bar: #00E87F
Icon: [flag / map-pin]
Title: "Regional sovereignty"
Body:  "Built in Pakistan for South Asian operators.
        Uraan AI can legally sell, deploy, and support
        in markets where US, UK, and Israeli vendors
        face export restrictions or political constraints."
Sub-points:
  · No ITAR / EAR restrictions
  · No foreign government approval required
  · Regional manufacturing cost advantage

CARD 3 — FIRST-MOVER POSITION
Top bar: #E8A020
Icon: [zap / flag]
Title: "First-mover position"
Body:  "No sovereign C4ISR platform exists in South Asia.
        The market is currently served by imported legacy
        systems. Uraan AI is building the indigenous
        alternative as defense sovereignty becomes a
        stated priority across every regional government."
Sub-points:
  · No direct regional competitor
  · Government-priority alignment
  · Platform network effects as client base grows
```

**Animation:**
- Header: fadeUp, centered
- Cards: staggerContainer — scaleUp, stagger 0.12s
- Top bars: scaleX 0→1 on entry, stagger 0.1s

---

## Section 05 — Comparable Outcomes

**Component:** src/components/sections/investors/ComparableOutcomes.tsx
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE + BODY  (left-aligned)
  [Comparable table — full width]
  [Disclaimer note]
[/Max 1280px]
```

**Header:**
```
LABEL:    "Comparable Outcomes"

HEADLINE: "The model has
           been proven."
          (40px Space Grotesk 700)

BODY:     "The vertically integrated defense technology
           model — hardware, software, and platform built
           in-house by a single company — has produced some
           of the most significant outcomes in modern defense
           investment. Uraan AI is building the same model
           for a market none of these companies can access."
          (16px Inter 400 — max 620px)
```

**Comparable table:**

```
| Company    | Model                          | Outcome                      |
|------------|--------------------------------|------------------------------|
| Baykar     | UAVs + GCS — full in-house     | ~$7B valuation, TB2 in 3     |
|            | Turkish sovereign tech          | active conflict zones         |
| Anduril    | Autonomous systems + Lattice   | $14B valuation, Series F     |
|            | US sovereign defense tech       | DoD's preferred NDS vendor   |
| Palantir   | Defense data platform           | $80B+ public market cap      |
|            | Software-first, gov-first       | AIP deployed in NATO ops     |
| Leonardo   | Italian C4ISR + UAVs + EW      | €14B market cap              |
|            | EU sovereign defense systems    | NATO and allied deployments  |
```

Table styling — same as engage-spec standards table:
```
Header row: bg #0F1623 — text white — 11px uppercase
Body rows: alternating bg #FFFFFF / #F4F6F4
Company column: Space Grotesk 700 — Slate Navy
Other columns: Inter 400 — secondary
Border: 1px #D8DCD8 — outer border-radius 12px
```

**Uraan AI row (below table — highlighted separately):**
```
[Dark card — bg #0F1623 — border-radius 0 0 12px 12px
 border-top: 2px solid #C8D8E8 — padding 20px 24px]
[Two column]
  Left:
    "Uraan AI"
    (Space Grotesk 700 — Arctic White — 16px)
    "Full C4ISR + UAV — sovereign South Asia"
    (Inter 400 — rgba(255,255,255,0.5) — 13px)
  Right:
    "Building now."
    (Space Grotesk 700 — Arctic White — 16px)
    "South Asia's first sovereign C4ISR platform."
    (Inter 400 — rgba(255,255,255,0.5) — 13px)
[/Two column]
```

**Disclaimer note (below table):**
```
"Valuations and figures cited are publicly reported estimates
 for reference purposes only. Uraan AI makes no representation
 regarding its own valuation or fundraising status."
(11px Inter 400 — muted — italic)
```

**Animation:**
- Header: fadeUp stagger
- Table: fadeUp, 0.6s, single block
- Uraan AI row: slideUp + fadeIn, delay 0.3s after table

---

## Section 06 — Contact IR

**Component:** src/components/sections/investors/ContactIR.tsx
**Background:** Slate Navy `#0F1623`
**Padding:** 120px top and bottom

**Layout:**
```
[Full width — Slate Navy]
  [Max 800px — centered]
    LABEL
    HEADLINE
    BODY
    [Contact form]
    PRIVACY NOTE
  [/Centered]
[/Full width]
```

**Content:**
```
LABEL:    "Investor Relations"
          (Arctic White — muted — uppercase)

HEADLINE: "Request an introduction."
          (48px Space Grotesk 800 — White — centered)

BODY:     "We engage selectively with investors whose thesis
           aligns with sovereign defense technology, deep
           tech infrastructure, and emerging market platform
           businesses. If that is you, we would like to talk."
          (16px Inter 400 — rgba(255,255,255,0.65) — centered
           max 560px)
```

**Contact form:**
```
[Form — max 480px — centered]

Field 1:  Full Name *
          (text input — placeholder: "Your name")

Field 2:  Fund or Firm *
          (text input — placeholder: "Organisation name")

Field 3:  Role *
          (text input — placeholder: "Partner, Principal, etc.")

Field 4:  Investment Focus
          (text input — placeholder: "Defense tech, deep tech, etc.")

Field 5:  Message *
          (textarea — 4 rows
           placeholder: "Brief context on your thesis or why
           you're reaching out")

[Submit button — full width]
  "Request an Introduction"
  bg: #C8D8E8  text: #0F1623
  border-radius: 8px  padding: 14px

[/Form]
```

Form field styling (dark mode — on Slate Navy bg):
```
Label:      11px Inter 500 uppercase 0.1em — rgba(255,255,255,0.5)
Input:      bg rgba(255,255,255,0.06)
            border: 1px solid rgba(255,255,255,0.15)
            border-radius: 8px
            padding: 12px 16px
            color: white
            font: 14px Inter 400
            placeholder: rgba(255,255,255,0.3)
Focus:      border-color: #C8D8E8
            outline: none
            bg: rgba(255,255,255,0.08)
```

**On form submit:**
- Client-side validation (required fields)
- POST to /api/contact with `type: 'investor'`
- Success state: form replaced with confirmation message
  "Your message has been received. We will be in touch."
  (16px Inter 400 — Arctic White — centered)
- No redirect — inline confirmation only

**Privacy note:**
```
"This form is for investor inquiries only. Information shared
 is kept strictly confidential and is not shared with any
 third party. No automated communications will be sent."
(11px Inter 400 — rgba(255,255,255,0.35) — centered — italic)
```

**Animation:**
- All content: fadeUp, stagger 0.1s
- Form: fadeUp, 0.5s, delay 0.3s

---

## SEO Metadata

```tsx
// src/app/investors/page.tsx

export const metadata = {
  title: 'Investors | Uraan AI',
  description: 'Uraan AI is South Asia\'s first sovereign defense
    technology company — building the full-stack C4ISR and UAV
    platform for a market underserved by Western vendors.',
  openGraph: {
    title: 'Investor Relations | Uraan AI',
    description: 'South Asia\'s sovereign defense technology
      opportunity. C4ISR, UAV systems, and battle management
      — built entirely in-house.',
    url: 'https://uraanai.com/investors',
    images: [{ url: '/brand/og-image.png', width: 1200, height: 630 }],
  },
  // Prevent indexing of investor page by search engines
  robots: {
    index: false,
    follow: false,
  },
}
```

**Note on robots:** The investors page is set to `noindex` by default.
This prevents the page from appearing in search results while still
being accessible via direct link — suitable for an early-stage company
that wants to control who sees investor-facing content.
Change to `index: true` when ready for broader visibility.

---

## API Route for IR Contact Form

**File:** src/app/api/contact/route.ts

```ts
// Handles all contact form submissions
// Routes to different email addresses based on `type` field

// type: 'investor' → ir@uraanai.com
// type: 'engage'   → engage@uraanai.com
// type: 'govt'     → procurement@uraanai.com
// type: 'partner'  → partnerships@uraanai.com
// type: 'press'    → press@uraanai.com

// Use Resend or Nodemailer for email delivery
// Store submission in a database or Supabase table for records
// Return 200 on success, 400 on validation failure, 500 on error
```

---

## Implementation Notes for Claude Code

1. Section components in `src/components/sections/investors/`
2. Build stage indicator: custom component using CSS flexbox
   for the phase dots and connecting line — no library needed
3. Stack diagram: plain HTML/CSS — no SVG needed
4. Comparable table: HTML `<table>` with CSS — same styling
   pattern as engage-spec standards table
5. Contact form: React controlled component with `useState`
   for field values and submission state
6. Form validation: HTML5 `required` attributes + JS validation
   before submit — no form library needed
7. Form submission: `fetch('/api/contact', { method: 'POST' })`
   — handle loading and error states explicitly
8. `robots: noindex` must be set on this page — confirm it is
   present in metadata before considering page complete
9. No social proof logos, no investor logos, no partner logos
   anywhere on this page — keep it text-only and institutional
10. The word "raise", "fundraising", "round", "Series", "valuation"
    must not appear anywhere in the visible page copy
11. No specific regional market size dollar figures — structural
    gap argument only (Zero, None, First framing)
12. Contact form on this page routes to /contact/investor
    (the dedicated investor inquiry sub-route)

---

*Uraan AI Investors Page Specification v1.1 — specs/investors-spec.md*
*Updated: global market framing, unsourced figures removed,
hero headline updated, key facts updated, opportunity cards
rewritten, contact route updated to /contact/investor*
