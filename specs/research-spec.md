# Uraan AI — Research Center Page Specification
**Version 1.0 — April 2026**
*specs/research-spec.md*

---

## Page Overview

**Route:** /research
**File:** src/app/research/page.tsx
**Mode:** Light — Tactical Linen base (#F0F2F0)

**Job:** Establish that Uraan AI is a research-driven company with a
documented path from research to product. Build deep credibility with
technical evaluators, government procurement bodies, and investors
who need to understand the foundation beneath our products.

Every product Uraan AI has built originated in documented research.
This page makes that visible — without revealing sensitive technical
details, proprietary methods, or implementation specifics.

**Tone:** Academic authority meets operational purpose.
This page reads like a serious research organisation that happens
to also build products — not like a startup trying to look credible.

**Disclosure level:**
Research is described at the capability and domain level only.
No algorithm details. No architecture specifics. No IP-revealing
implementation information. The goal is to demonstrate breadth,
depth, and rigour — not to teach competitors how we work.

**Page sections (in order):**
1. Navigation (shared)
2. Page Hero
3. Research Philosophy
4. Research Areas
5. Research-to-Product Path
6. Research Methodology
7. Publications & Recognition (if applicable)
8. CTA Block
9. Footer (shared)

---

## Section 01 — Page Hero

**Component:** src/components/sections/research/ResearchHero.tsx
**Type:** Full Bleed Hero — 70vh
**Background:** Dark — abstract data / signal / grid imagery

**Layout:**
```
[70vh — dark overlay on background]
  [Content — vertically centered, left-aligned, max 800px]
    EYEBROW
    HEADLINE
    BODY
  [/Content]
[/70vh]
```

**Background:**
- Abstract imagery: signal waveforms, data visualisations,
  topographic grid patterns — no recognisable equipment
- Overlay: `linear-gradient(to right,
  rgba(15,22,35,0.95) 0%,
  rgba(15,22,35,0.7) 60%,
  rgba(15,22,35,0.3) 100%)`

**Content:**
```
EYEBROW:   "Uraan AI Research Center"
           (11px Inter 500 uppercase — #C8D8E8 — 0.14em)

HEADLINE:  "From research
            to reality."
           (72px Space Grotesk 800 — White
            letter-spacing: -0.03em)

BODY:      "Every capability Uraan AI has built — every module,
            every algorithm, every hardware system — began with
            research. Documented. Validated. Field-tested before
            it became a product."
           (18px Inter 400 — rgba(255,255,255,0.72) — max 580px)
```

**No CTA in the hero** — this page opens with a statement,
not a conversion moment. CTA comes at the end.

**Animation (page load):**
```
0ms    Background fadeIn (1.0s)
200ms  Eyebrow slideRight (0.4s)
350ms  Headline fadeUp (0.8s)
600ms  Body fadeUp (0.5s)
```

---

## Section 02 — Research Philosophy

**Component:** src/components/sections/research/ResearchPhilosophy.tsx
**Background:** White `#FFFFFF`
**Padding:** 120px top and bottom

**Layout:**
```
[Two column — 50/50 — max 1280px]
  Left (text):
    LABEL
    HEADLINE
    BODY — paragraph 1
    BODY — paragraph 2

  Right (visual):
    PHILOSOPHY PILLARS (3 items — vertical)
[/Two column]
```

**Left content:**
```
LABEL:    "Our Approach"

HEADLINE: "Research first.
           Products second."
          (40px Space Grotesk 700)

BODY P1:  "Uraan AI does not start with a product roadmap
           and work backward into research. We start with
           a problem — a gap in capability, a limitation in
           existing systems, an unmet operational need — and
           we research it until we understand it completely.
           Only then do we build."
          (16px Inter 400 — max 500px)

BODY P2:  "This sequence matters. It means every Uraan AI
           product carries the weight of validated research
           behind it — not assumption. It means we do not
           retrofit capability into systems not designed
           to carry it. And it means we can explain exactly
           why every design decision was made."
          (16px Inter 400 — max 500px — margin-top 16px)
```

**Right — Philosophy pillars (3 — vertical stack):**

Each pillar:
```
[Border-left 3px solid — pillar color]
[Padding: 0 0 0 24px — margin-bottom 32px]
  [Title — 16px Space Grotesk 700 — #0F1623]
  [Body — 14px Inter 400 — #5A6464 — mt 6px]
```

```
PILLAR 1 — border #4A9FD4
Title: "Simulation before field"
Body:  "Every research program begins in simulation.
        We validate in controlled environments before
        we ever deploy in the field. This reduces risk
        and accelerates the path to reliable capability."

PILLAR 2 — border #00E87F
Title: "Standards-referenced"
Body:  "All research is conducted with reference to
        applicable military and international standards.
        What we build will interoperate with allied
        systems — that requirement shapes our research
        from the first day."

PILLAR 3 — border #9B6DFF
Title: "Documented and reproducible"
Body:  "Research that cannot be documented is not
        research — it is guesswork. Every program
        produces documented findings that feed directly
        into product development."
```

**Animation:**
- Left: slideRight, 0.6s
- Pillars: staggerContainer — slideLeft, stagger 0.15s

---

## Section 03 — Research Areas

**Component:** src/components/sections/research/ResearchAreas.tsx
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE + BODY  (left-aligned)
  [Research area cards — 2 col grid]
    [Area card × 8]
  [/2 col grid]
[/Max 1280px]
```

**Header:**
```
LABEL:    "Research Areas"

HEADLINE: "Eight domains.
           One mission."
          (40px Space Grotesk 700)

BODY:     "Uraan AI's research programs span eight capability
           domains — each directly connected to a product
           capability or hardware system we have built or
           are currently building."
          (16px Inter 400 — max 560px)
```

**Research area cards (8 — 2 col grid):**

Each card anatomy:
```
[White card — border 1px #D8DCD8 — border-radius 12px]
[Left strip — 4px — domain color]
[Padding: 24px 28px]
  [Status badge — top right — "Active" / "Completed"]
  [Icon — 28px — domain color]
  [Domain — 11px Inter 500 uppercase — muted — mt 4px]
  [Title — 18px Space Grotesk 700 — #0F1623 — mt 10px]
  [Body — 13px Inter 400 — #5A6464 — mt 8px — lh 1.6]
  [Contribution — 12px Inter 500 — domain color — mt 16px]
  ["→ Contributes to: [product/module name]"]
[/Padding]
```

Status badge styling:
```
Active:    bg rgba(0,232,127,0.12)  text #00E87F
Completed: bg rgba(200,216,232,0.12) text #3A5A7A
```

```
AREA 1 — GEOSPATIAL INTELLIGENCE
Color: #4A9FD4
Status: Completed
Icon: [map]
Domain: "Geospatial · Terrain Analysis"
Title: "Geospatial Intelligence & Terrain Analysis"
Body:  "Research into real-time geospatial data processing,
        terrain modelling, viewshed analysis, and the
        integration of multi-source geographical datasets
        into operational command interfaces."
Contribution: "→ Contributes to: ENGAGE Terra module"

AREA 2 — UAV AUTONOMY
Color: #00E87F
Status: Active
Icon: [drone / wind]
Domain: "UAV · Autonomy · Navigation"
Title: "UAV Autonomy & GPS-Denied Navigation"
Body:  "Research into autonomous UAV operation in GPS-denied
        and communications-contested environments — including
        visual navigation, terrain-referenced positioning,
        and resilient autonomous decision-making."
Contribution: "→ Contributes to: ENGAGE Eyes module · UAV Hardware"

AREA 3 — DATA FUSION
Color: #9B6DFF
Status: Active
Icon: [git-merge / layers]
Domain: "Data Fusion · Real-Time Processing"
Title: "Real-Time Multi-Source Data Fusion"
Body:  "Research into architectures for fusing heterogeneous
        data streams — sensor feeds, intelligence reports,
        UAV telemetry, and communication intercepts — into
        a unified, coherent operational picture in real time."
Contribution: "→ Contributes to: ENGAGE Intel · ENGAGE Command"

AREA 4 — MILITARY SYMBOLOGY
Color: #C8D8E8
Status: Completed
Icon: [flag / crosshair]
Domain: "Military Standards · Symbology"
Title: "Military Symbology & Standards Compliance"
Body:  "Deep research into MIL-STD-2525D, APP-6, and
        associated NATO symbology standards — including
        implementation methodology for real-time tactical
        symbol rendering at scale on modern web platforms."
Contribution: "→ Contributes to: ENGAGE Terra · ENGAGE Command"

AREA 5 — TACTICAL AI
Color: #E8A020
Status: Active
Icon: [brain]
Domain: "Artificial Intelligence · Decision Support"
Title: "AI for Tactical Decision Support"
Body:  "Research into machine learning models and AI systems
        for tactical applications — threat classification,
        course-of-action analysis, pattern-of-life detection,
        and natural language interfaces for operational data."
Contribution: "→ Contributes to: ENGAGE Intel module (all 8 AI domains)"

AREA 6 — COMMUNICATIONS
Color: #E84040
Status: Active
Icon: [radio]
Domain: "Communications · Encryption"
Title: "Encrypted Communications in Contested Environments"
Body:  "Research into robust encrypted communication protocols
        for degraded and contested electromagnetic environments
        — including frequency-hopping, mesh networking, and
        low-probability-of-intercept communication techniques."
Contribution: "→ Contributes to: Communication Hardware · ENGAGE platform"

AREA 7 — SIM-TO-REAL
Color: #4A9FD4
Status: Completed
Icon: [monitor / play]
Domain: "Simulation · Mission Transfer"
Title: "Sim-to-Real Mission Transfer"
Body:  "Research into methodologies for planning, rehearsing,
        and validating missions in simulation environments —
        and transferring those plans directly to live systems
        without manual reconfiguration."
Contribution: "→ Contributes to: ENGAGE Horizon module"

AREA 8 — HARDWARE
Color: #00E87F
Status: Active
Icon: [cpu / circuit]
Domain: "Hardware · Miniaturisation"
Title: "Hardware Design for Field-Deployable Systems"
Body:  "Research into hardware design principles for
        field-deployable defense systems — ruggedisation
        standards, power management, thermal performance,
        and miniaturisation for handheld and UAV-mounted
        applications."
Contribution: "→ Contributes to: All Hardware product categories"
```

**Animation:**
- Header: fadeUp stagger
- Cards: staggerContainer — fadeUp, stagger 0.08s

---

## Section 04 — Research-to-Product Path

**Component:** src/components/sections/research/ResearchToProduct.tsx
**Background:** White `#FFFFFF`
**Padding:** 120px top and bottom

**Job:** Show the documented path from research program through to
deployed product capability. Phase-based — no dates, no timelines,
no commitments. This is about demonstrating that the process exists
and is rigorous.

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE + BODY  (centered — max 720px)
  [Phase flow — horizontal on desktop, vertical on mobile]
    [Phase 1] → [Phase 2] → [Phase 3] → [Phase 4] → [Phase 5]
  [/Phase flow]
  [Examples strip — 3 research-to-product examples]
[/Max 1280px]
```

**Header (centered):**
```
LABEL:    "The Path"

HEADLINE: "Every product started
           as a research question."
          (40px Space Grotesk 700 — centered)

BODY:     "The path from research to product at Uraan AI
           follows a documented five-phase process. No
           capability enters a product until it has cleared
           every phase."
          (16px Inter 400 — centered — max 600px)
```

**Phase flow (5 phases):**

Same visual pattern as ENGAGE Mission Workflows:
```
[01 PROBLEM]  →  [02 RESEARCH]  →  [03 VALIDATION]
→  [04 INTEGRATION]  →  [05 DEPLOYMENT]
```

Phase detail (shown below diagram — tab-switched or always visible):
```
PHASE 1 — PROBLEM DEFINITION
"Identify the operational gap or technical limitation.
 Define the research question precisely."

PHASE 2 — RESEARCH PROGRAM
"Structured investigation — literature review, simulation,
 experimental design, and iterative testing."

PHASE 3 — VALIDATION
"Field validation against real operational conditions.
 Standards compliance verification. Peer review where applicable."

PHASE 4 — INTEGRATION
"Translation of validated research findings into product
 specifications. Architecture design. Prototype development."

PHASE 5 — DEPLOYMENT
"Production, testing, and deployment as a product capability.
 Continuous monitoring and research feedback loop."
```

**Examples strip (3 examples — cards):**
```
EXAMPLE 1:
Research: "GPS-denied UAV navigation"
Product:  "ENGAGE Eyes — autonomous navigation capability"
Phase:    "Research completed → In integration"

EXAMPLE 2:
Research: "Real-time MIL-STD-2525D symbol rendering"
Product:  "ENGAGE Terra — NATO symbology layer"
Phase:    "Deployed in product"

EXAMPLE 3:
Research: "Multi-source data fusion architecture"
Product:  "ENGAGE Intel — real-time data fusion"
Phase:    "Active research program"
```

Each example card:
```
[White card — border 1px #D8DCD8 — border-radius 12px — padding 24px]
  [Label — "RESEARCH" — text-label — muted]
  [Research title — 15px Space Grotesk 700 — #0F1623 — mt 8px]
  [Arrow — → — #C8D8E8 — mt 12px]
  [Label — "PRODUCT CAPABILITY" — text-label — muted — mt 12px]
  [Product title — 15px Space Grotesk 700 — #0F1623 — mt 8px]
  [Phase badge — bottom — status color]
```

**Animation:**
- Header: fadeUp, centered
- Phase nodes: staggerContainer — scaleUp, stagger 0.15s
- Connectors: scaleX 0→1, stagger after nodes
- Example cards: staggerContainer — fadeUp, stagger 0.1s

---

## Section 05 — Research Methodology

**Component:** src/components/sections/research/Methodology.tsx
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE + BODY  (left-aligned)
  [Methodology grid — 2 col × 2 row — 4 cells]
[/Max 1280px]
```

**Header:**
```
LABEL:    "Methodology"

HEADLINE: "How we conduct research."
          (40px Space Grotesk 700)

BODY:     "Uraan AI research programs follow a consistent
           methodology across all eight domains — ensuring
           that findings are reproducible, standards-compliant,
           and directly applicable to product development."
          (16px Inter 400 — max 560px)
```

**Methodology cells (4 — 2×2 grid):**

Cell anatomy:
```
[Border-top 2px solid — method color]
[Padding-top 24px]
  [Icon — 28px — method color]
  [Title — 16px Space Grotesk 700 — #0F1623 — mt 14px]
  [Body — 14px Inter 400 — #5A6464 — mt 8px — lh 1.6]
```

```
CELL 1 — color #4A9FD4
Icon: [monitor]
Title: "Simulation-first"
Body:  "All research begins in simulation. We model the
        problem, test hypotheses, and iterate in controlled
        virtual environments before moving to physical
        hardware or field trials."

CELL 2 — color #00E87F
Icon: [check-circle]
Title: "Field-validated"
Body:  "Simulation findings are validated against real
        operational conditions. No capability is considered
        ready for product integration until it has performed
        under field conditions."

CELL 3 — color #C8D8E8
Icon: [book-open]
Title: "Standards-referenced"
Body:  "All research is conducted with reference to
        applicable military and international standards
        from the outset — not applied as a compliance
        checkbox at the end."

CELL 4 — color #9B6DFF
Icon: [file-text]
Title: "Documented"
Body:  "Every program produces internal research
        documentation — findings, methodology, validation
        results, and integration specifications — before
        any capability enters a product."
```

**Animation:**
- Header: fadeUp stagger
- Cells: staggerContainer — fadeUp, stagger 0.1s

---

## Section 06 — Publications & Recognition

**Component:** src/components/sections/research/Publications.tsx
**Background:** White `#FFFFFF`
**Padding:** 80px top and bottom

**Render condition:** This section is OPTIONAL.
Only include if Uraan AI has actual publications, conference
presentations, or formal recognitions to list.
If not yet applicable — omit this section entirely from the build.
Do not create a placeholder or "coming soon" version.

**If included, content:**
```
LABEL:    "Publications & Recognition"
HEADLINE: "Shared with the field."
BODY:     "Selected research findings shared through
           academic and industry channels."

List of publications/presentations:
Each item:
  [Title] — [Conference / Journal]
  [Year] — [Domain area]
  No DOI links publicly — internal reference only
```

---

## Section 07 — CTA Block

**Component:** Reuses shared CTABlock.tsx
**Background:** Slate Navy `#0F1623`
**Padding:** 120px top and bottom

**Content:**
```
LABEL:    "Research Partnerships"
          (Arctic White — muted — centered)

HEADLINE: "Interested in what
           we are researching?"
          (48px Space Grotesk 800 — White — centered)

BODY:     "We engage with select academic institutions,
           government research bodies, and industry partners
           whose work aligns with our research agenda.
           If that is you — get in touch."
          (16px Inter 400 — rgba(255,255,255,0.65) — centered
           max 520px)

PRIMARY:  [Get in Touch]
          → /contact
          bg: #C8D8E8  text: #0F1623

SECONDARY: "Explore our products →"
           → /products
           (text link — Arctic White)
```

---

## SEO Metadata

```tsx
export const metadata = {
  title: 'Research Center | Uraan AI',
  description:
    'Uraan AI is a research-driven defense technology company. ' +
    'Every product capability is backed by documented research ' +
    'across eight domains — from geospatial intelligence and ' +
    'UAV autonomy to tactical AI and encrypted communications.',
  openGraph: {
    title: 'Research Center | Uraan AI',
    description:
      'From research to reality. Eight active and completed research ' +
      'domains — all feeding directly into Uraan AI products.',
    url: 'https://uraanai.com/research',
    images: [{ url: '/brand/og-image.png', width: 1200, height: 630 }],
  },
}
```

---

## Implementation Notes for Claude Code

1. Section components in `src/components/sections/research/`
2. Research area cards (Section 03): the "Contributes to" line
   at the bottom is a key design element — give it visual weight
   with the domain color and an arrow prefix
3. Research-to-product phase flow (Section 04): same component
   pattern as ENGAGE Mission Workflows — reuse `MissionWorkflows`
   pattern or abstract it into a shared `PhaseFlow` component
   at `src/components/ui/PhaseFlow.tsx`
4. Status badges on research cards: use the existing `Badge`
   component with success (Active) and neutral (Completed) variants
5. Publications section (Section 06): render conditionally —
   wrap in `{publications && publications.length > 0 && <Section />}`
   — if no publications array is provided, section does not render
6. No external links on this page — no links to academic papers,
   conferences, or institutional websites
7. Research area cards are NOT clickable — they have no detail page
   The card itself contains all visible information
8. The research-to-product examples (Section 04) should be easy
   to update — store in a data file at `src/data/research-examples.ts`
   so Awais can update without touching component code
9. Research area data: store at `src/data/research-areas.ts`
   for the same reason — easy to add new areas without code changes
10. Hero has no CTA — this is intentional. Do not add one.

---

*Uraan AI Research Center Page Specification v1.0 — specs/research-spec.md*
