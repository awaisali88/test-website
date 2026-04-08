# Uraan AI — Hardware Systems Page Specification
**Version 1.0 — April 2026**
*specs/hardware-spec.md*

---

## Page Overview

**Route:** /hardware
**File:** src/app/hardware/page.tsx
**Mode:** Light — Tactical Linen base (#F0F2F0)

**Job:** Establish clearly and credibly that Uraan AI builds hardware —
not just software. Explain the three operating modes (standalone,
full-stack, third-party integrated). Describe the hardware product
categories. Communicate the integration policy and custom development
capability. Compel qualified hardware inquiries.

**Integration policy (displayed on page):**
"Uraan AI hardware ships with standard open protocols for baseline
interoperability. Deep integration with third-party systems is
available under commercial agreement."

**Page sections (in order):**
1. Navigation (shared)
2. Page Hero
3. Three Operating Modes
4. Hardware Product Categories
5. Interoperability & Integration
6. Custom Hardware Development
7. Why Hardware Matters
8. CTA Block
9. Footer (shared)

---

## Section 01 — Page Hero

**Component:** src/components/sections/hardware/HardwareHero.tsx
**Type:** Full Bleed Hero — 70vh
**Background:** Dark — deep navy with hardware/circuit imagery

**Layout:**
```
[70vh — dark overlay on background]
  [Content — vertically centered, left-aligned, max 800px]
    EYEBROW
    HEADLINE
    BODY
    CTA
  [/Content]
[/70vh]
```

**Background:**
- Imagery: close-up of ruggedized hardware, circuit boards,
  or tactical field equipment — desaturated, cool-shifted
- Overlay: `linear-gradient(135deg, rgba(15,22,35,0.92) 0%,
  rgba(15,22,35,0.65) 100%)`

**Content:**
```
EYEBROW:   "Uraan AI Hardware Division"
           (11px Inter 500 uppercase — #C8D8E8 — 0.14em)

HEADLINE:  "We build the
            hardware too."
           (72px Space Grotesk 800 — White
            letter-spacing: -0.03em)

BODY:      "Uraan AI does not stop at software. We design and
            manufacture ruggedized hardware — from command
            terminals and tactical handhelds to UAV airframes
            and encrypted communication systems. Everything
            built to run in the most demanding environments
            on earth."
           (18px Inter 400 — rgba(255,255,255,0.72) — max 600px)

CTA:       [Discuss Hardware Requirements]
           → /contact/engage
           bg: #C8D8E8  text: #0F1623
```

**Animation (page load):**
```
0ms    Background fadeIn (1.0s)
150ms  Eyebrow slideRight (0.4s)
300ms  Headline fadeUp (0.8s)
550ms  Body fadeUp (0.5s)
750ms  CTA scaleUp (0.4s)
```

---

## Section 02 — Three Operating Modes

**Component:** src/components/sections/hardware/OperatingModes.tsx
**Background:** White `#FFFFFF`
**Padding:** 120px top and bottom

**Job:** This is the most important conceptual section on the page.
Establish the three modes up front so every subsequent section
is understood in context. Buyers need to know immediately whether
your hardware fits their situation.

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE + BODY  (centered — max 720px)
  [3-column mode cards]
    [Mode card × 3]
  [/3-column]
[/Max 1280px]
```

**Header (centered):**
```
LABEL:    "How Our Hardware Works"

HEADLINE: "Three modes.
           One hardware platform."
          (40px Space Grotesk 700 — centered)

BODY:     "Uraan AI hardware is designed to fit your environment —
           whether you already have a software stack, want our full
           platform, or need hardware that operates completely
           independently."
          (16px Inter 400 — centered — max 600px)
```

**Mode cards (3 — equal columns, featured styling):**

Each mode card:
```
[White card — border 1px #D8DCD8 — border-radius 12px]
[Top strip — 4px — mode accent color]
[Padding: 32px]
  [Mode number — 13px Inter 500 uppercase — muted]
  [Icon — 40px — mode color — mt 16px]
  [Title — 20px Space Grotesk 700 — #0F1623 — mt 16px]
  [Body — 14px Inter 400 — #5A6464 — mt 10px — lh 1.65]
  [Best for — 12px Inter 500 — muted — mt 20px]
  [Best for value — 13px Inter 500 — #0F1623]
[/Padding]
```

```
MODE 1 — STANDALONE
Top strip: #4A9FD4
Icon: [box / package]
Number: "Mode 01"
Title: "Standalone"
Body:  "Uraan AI hardware operates fully independently —
        no software required. Sensors, communication
        systems, and field devices that function as
        self-contained units without any platform
        dependency."
Best for label: "BEST FOR"
Best for value: "Clients who need hardware only — integrated
                 into their own existing systems or workflows"

MODE 2 — FULL-STACK
Top strip: #00E87F
Icon: [layers]
Number: "Mode 02"
Title: "Full-Stack"
Body:  "Hardware and ENGAGE software working as one
        unified system. The complete Uraan AI platform —
        from airframes and handhelds to command terminals
        and communication hardware — all integrated natively
        and operating as a single system."
Best for label: "BEST FOR"
Best for value: "Clients deploying the full ENGAGE platform
                 and requiring complete end-to-end capability"

MODE 3 — THIRD-PARTY INTEGRATED
Top strip: #C8D8E8
Icon: [plug / link]
Number: "Mode 03"
Title: "Third-Party Integrated"
Body:  "Uraan AI hardware ships with standard open protocols
        (MAVLink, CoT, STANAG) for baseline interoperability
        with existing third-party systems. Deep integration
        is available under commercial agreement — Uraan AI
        controls the scope and depth of integration on a
        contract-by-contract basis."
Best for label: "BEST FOR"
Best for value: "Clients with existing software infrastructure
                 who need compatible, high-quality hardware"
```

**Policy callout below cards:**
```
[Info strip — bg rgba(200,216,232,0.1) — border 1px #C8D8E8
 border-radius 8px — padding 16px 20px — max 860px — centered]
  [info icon — 16px — #3A5A7A]
  "Baseline interoperability via standard protocols is included
   with all hardware. Deep third-party integration is available
   under commercial agreement."
  (13px Inter 400 — #3A5A7A)
```

**Animation:**
- Header: fadeUp stagger, centered
- Cards: staggerContainer — scaleUp + fadeUp, stagger 0.12s
- Policy strip: fadeUp, delay 0.4s

---

## Section 03 — Hardware Product Categories

**Component:** src/components/sections/hardware/ProductCategories.tsx
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE  (left-aligned)
  [Category list — alternating split sections]
    [Category A — text left, visual right]
    [Category B — visual left, text right]
    [Category C — text left, visual right]
    ... alternating
  [/Category list]
[/Max 1280px]
```

**Header:**
```
LABEL:    "Hardware Categories"

HEADLINE: "Built for the field.
           Designed to last."
          (40px Space Grotesk 700)
```

**Categories (6 total — alternating split layout):**

Each category split:
```
[Two column — 50/50 — padding 64px 0 — border-bottom 1px #D8DCD8]
  Text side:
    [Category number — 11px Inter 500 uppercase — muted]
    [Title — 28px Space Grotesk 700 — #0F1623 — mt 8px]
    [Body — 15px Inter 400 — #5A6464 — mt 12px — max 420px]
    [Capability list — 4 items — icon + text]
    [Operating modes — which modes this hardware supports]

  Visual side:
    [Dark card — bg #141D2E — border-radius 12px — padding 32px]
     Placeholder hardware diagram or icon composition
    [/Dark card]
```

```
CATEGORY 1 — Command & Control Terminals
Number: "01"
Title:  "Command & Control Terminals"
Body:   "Ruggedized command stations designed for operational
         headquarters and field command posts. Built to
         military environmental specifications — shock,
         vibration, dust, and temperature resistant."
Capabilities:
  · Full ENGAGE platform terminal
  · Multi-display command interface support
  · Encrypted network connectivity
  · Uninterruptible power configuration
Modes: Standalone · Full-Stack · Third-Party

CATEGORY 2 — Customised Handheld Devices
Number: "02"
Title:  "Customised Handheld Devices"
Body:   "Purpose-built ruggedized handhelds designed to run
         specific ENGAGE modules in the field. Each device
         is configured for the operator role it serves —
         UAV operator, intelligence analyst, field commander."
Capabilities:
  · Role-specific ENGAGE module configuration
  · Sunlight-readable display
  · Glove-compatible touch interface
  · GPS, compass, and barometric sensor integration
Modes: Full-Stack (primary) · Third-Party

CATEGORY 3 — Communication Hardware
Number: "03"
Title:  "Communication Hardware"
Body:   "Encrypted datalinks, tactical radios, and team
         communication hardware for contested and congested
         electromagnetic environments. Designed to maintain
         command connectivity when commercial networks fail."
Capabilities:
  · Encrypted point-to-point datalinks
  · Tactical radio systems
  · UAV-to-GCS communication hardware
  · Mesh network nodes for distributed operations
Modes: Standalone · Full-Stack · Third-Party

CATEGORY 4 — UAV Hardware
Number: "04"
Title:  "UAV Hardware"
Body:   "Complete unmanned aerial vehicle hardware —
         from airframes and propulsion systems to payload
         integration and ground control stations. Designed
         from the airframe up for mission-specific deployment."
Capabilities:
  · Fixed-wing, rotary, and VTOL airframe designs
  · Mission-specific payload integration
  · Ruggedized ground control stations
  · Encrypted UAV-to-GCS datalinks
Modes: Standalone · Full-Stack · Third-Party

CATEGORY 5 — Sensor & Surveillance Systems
Number: "05"
Title:  "Sensor & Surveillance Systems"
Body:   "EO/IR payloads, gimbal systems, and ground-based
         sensor platforms for persistent surveillance and
         intelligence collection across any terrain or
         operational environment."
Capabilities:
  · Electro-optical and infrared camera systems
  · Stabilised gimbal platforms
  · Ground-based perimeter sensor arrays
  · Real-time video processing and transmission
Modes: Standalone · Full-Stack · Third-Party

CATEGORY 6 — Custom Hardware Development
Number: "06"
Title:  "Custom Hardware Development"
Body:   "If your mission requires hardware that does not
         exist yet — Uraan AI will design and build it.
         From initial concept through to field-deployable
         prototype, we handle the full hardware development
         lifecycle in-house."
Capabilities:
  · Mission requirements → hardware specification
  · Prototype design and fabrication
  · Environmental and operational testing
  · Production and delivery
Modes: Any configuration — built to requirement
```

**Animation:**
- Header: fadeUp stagger
- Each category: alternating slideRight / slideLeft as
  user scrolls through the list — triggers on inView

---

## Section 04 — Interoperability & Integration

**Component:** src/components/sections/hardware/Interoperability.tsx
**Background:** White `#FFFFFF`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE + BODY  (left-aligned)
  [Standards table]
  [Policy statement — highlighted]
[/Max 1280px]
```

**Header:**
```
LABEL:    "Interoperability"

HEADLINE: "Standard protocols.
           Controlled integration."
          (40px Space Grotesk 700)

BODY:     "Uraan AI hardware is built on internationally
           recognised defense communication standards.
           This ensures baseline interoperability with
           allied systems, legacy platforms, and third-party
           software out of the box — while deeper integration
           is available under commercial agreement."
          (16px Inter 400 — max 600px)
```

**Standards table:**
```
| Protocol / Standard | Domain              | Baseline Support |
|---------------------|---------------------|------------------|
| MAVLink 1.0 / 2.0   | UAV Communication   | Included         |
| STANAG 4586         | UAV Interoperability| Included         |
| CoT / ATAK          | Situational Aware.  | Included         |
| MIL-STD-1553        | Avionics Data Bus   | Included         |
| Link 16 / JTIDS     | Tactical Data Link  | By Agreement     |
| PDL-17              | Pakistan Data Link  | Included         |
| STANAG 4607         | Ground Moving Target| By Agreement     |
| AES-256             | Encryption          | Included         |
```

Table styling: same pattern as engage-spec standards table.
"By Agreement" cells: muted text + small lock icon.

**Policy statement (below table):**
```
[Full-width — bg #0F1623 — border-radius 12px — padding 32px 40px]
  [Two column — 70/30]
    Left:
      "Baseline interoperability via standard protocols
       is included with all Uraan AI hardware products.
       Deep integration with third-party systems —
       including custom API access, classified protocol
       support, and advanced ENGAGE connectivity —
       is available under commercial agreement."
      (16px Inter 400 — White)

    Right:
      [Contact CTA]
      "Discuss integration requirements →"
      → /contact/engage
      (text link — Arctic White)
  [/Two column]
```

**Animation:**
- Header: fadeUp stagger
- Table: fadeUp, single block
- Policy statement: fadeUp, delay 0.2s

---

## Section 05 — Custom Hardware Development

**Component:** src/components/sections/hardware/CustomDevelopment.tsx
**Type:** Split Section
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Two column — 55/45 — max 1280px]
  Left (text):
    LABEL
    HEADLINE
    BODY
    PROCESS STEPS

  Right (visual):
    DEVELOPMENT PROCESS DIAGRAM
[/Two column]
```

**Left content:**
```
LABEL:    "Custom Development"

HEADLINE: "If the hardware
           doesn't exist — we build it."
          (40px Space Grotesk 700)

BODY:     "Every Uraan AI product started as a custom
           requirement. Our hardware engineering team
           works from mission requirements through to
           field-deployable systems — handling the full
           development lifecycle in-house."
          (16px Inter 400 — max 500px)

PROCESS STEPS (4 steps — vertical list):

  Step 1: [01] "Requirements"
               "Define the mission, environment, and
                technical constraints"

  Step 2: [02] "Specification"
               "Hardware specification, component
                selection, and architecture design"

  Step 3: [03] "Prototype"
               "Design, fabrication, and iterative
                testing against requirements"

  Step 4: [04] "Delivery"
               "Production, field testing, and
                ongoing support"
```

**Right — Development process diagram:**
Simple vertical flow SVG:
```
[MISSION REQUIREMENT]
         ↓
  [SPECIFICATION]
         ↓
   [PROTOTYPE]
         ↓
  [FIELD TESTING]
         ↓
   [PRODUCTION]
```

Each node: White card, 1px #D8DCD8 border, border-radius 8px
Active line between nodes: 2px dashed #C8D8E8
Nodes animate in top→bottom, stagger 0.15s

**Animation:**
- Left: slideRight, 0.6s
- Right diagram: slideLeft, 0.6s, delay 0.15s

---

## Section 06 — Why Hardware Matters

**Component:** src/components/sections/hardware/WhyHardwareMatters.tsx
**Type:** Full-width dark band
**Background:** Slate Navy `#0F1623`
**Padding:** 100px top and bottom

**Layout:**
```
[Full width — Slate Navy]
  [Max 1280px centered]
    LABEL + HEADLINE  (centered)
    [3-column reason grid]
  [/Max 1280px]
[/Full width]
```

**Header (centered):**
```
LABEL:    "The Hardware Advantage"

HEADLINE: "Software alone is not enough."
          (40px Space Grotesk 700 — White — centered)
```

**Reason grid (3 — equal columns):**

Each cell (no card chrome — white text on dark bg):
```
[Icon — 32px — Arctic White]
[Title — 16px Space Grotesk 700 — White — mt 16px]
[Body — 14px Inter 400 — rgba(255,255,255,0.6) — mt 8px]
```

```
REASON 1:
Icon: [shield]
Title: "Control the full stack"
Body:  "When you build the hardware and the software,
        you control every variable. No integration
        surprises. No third-party failure points.
        No foreign component risk."

REASON 2:
Icon: [cpu]
Title: "Purpose-built performance"
Body:  "Off-the-shelf hardware is designed for general
        use. Uraan AI hardware is designed for one
        thing — your mission. The performance difference
        is not incremental. It is categorical."

REASON 3:
Icon: [tool]
Title: "Adapt without permission"
Body:  "When the mission changes, hardware built by
        someone else cannot always adapt. Hardware
        built by the same team that built the software
        can be updated, modified, and redeployed
        without third-party approval."
```

**Animation:**
- Header: fadeUp, centered
- Reasons: staggerContainer — fadeUp, stagger 0.12s

---

## Section 07 — CTA Block

**Component:** Reuses shared CTABlock.tsx
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Content:**
```
LABEL:    "Hardware Inquiry"
          (SectionLabel — muted — centered)

HEADLINE: "Tell us what your
           mission requires."
          (48px Space Grotesk 800 — #0F1623 — centered)

BODY:     "Whether you need an off-the-shelf hardware category
           or a completely custom-designed system — reach out
           and we will tell you what is possible."
          (16px Inter 400 — #5A6464 — centered — max 480px)

PRIMARY:  [Discuss Hardware Requirements]
          → /contact/engage
          bg: #0F1623  text: #F0F2F0

SECONDARY: "Explore our software platform →"
           → /products/engage
           (text link — #5A6464)
```

---

## SEO Metadata

```tsx
export const metadata = {
  title: 'Hardware Systems | Uraan AI',
  description:
    'Uraan AI designs and manufactures ruggedized defense hardware — ' +
    'command terminals, tactical handhelds, UAV systems, and ' +
    'communication equipment. Standalone, full-stack, or third-party ' +
    'integrated. Available globally.',
  openGraph: {
    title: 'Hardware Systems | Uraan AI',
    description:
      'Purpose-built defense hardware — from UAV airframes to ' +
      'encrypted communication systems. Built in-house. ' +
      'Deployable worldwide.',
    url: 'https://uraanai.com/hardware',
    images: [{ url: '/brand/og-image.png', width: 1200, height: 630 }],
  },
}
```

---

## Implementation Notes for Claude Code

1. Section components in `src/components/sections/hardware/`
2. Three operating modes — mode cards are the centrepiece of
   this page — give them full visual weight
3. Policy callout strip (Section 02): uses Arctic White border
   and tint — same token as `--color-accent-subtle`
4. Category list (Section 03): alternating split sections use
   `slideRight` / `slideLeft` alternating per category —
   not a grid, a vertical list of splits
5. Standards table "By Agreement" cells: add a small lock icon
   from Lucide (`<Lock size={12} />`) inline before the text
6. Development process diagram (Section 05): build as inline
   SVG component at `src/components/ui/DevelopmentFlow.tsx`
7. All placeholder hardware imagery: use dark abstract placeholder
   cards (`bg #141D2E`, border-radius 12px) until real product
   photography is available
8. No product pricing, no lead times, no inventory information
   on this page — hardware is custom / inquiry-based
9. All CTAs route to `/contact/engage` — hardware inquiries
   use the ENGAGE inquiry form as the entry point
10. "Custom Hardware Development" section (05): the four process
    steps animate as a sequential reveal — each step fades in
    after the previous, 0.3s stagger

---

*Uraan AI Hardware Systems Page Specification v1.0 — specs/hardware-spec.md*
