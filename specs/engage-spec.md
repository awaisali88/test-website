# Uraan AI — ENGAGE Product Page Specification
**Version 1.1 — April 2026**
*specs/engage-spec.md*

---

## Page Overview

**Route:** /products/engage
**File:** src/app/products/engage/page.tsx
**Mode:** Light — Tactical Linen base (#F0F2F0)
**Job:** Give any defense procurement officer, government evaluator,
or investor enough depth to fully understand what ENGAGE is, what it
does, and why it is different — and compel them to make contact.

**Critical rule:** No external links. No app URL. No documentation URL.
No demo. Every exit from this page goes to /contact/engage only.

**Key rule on metrics:** Do NOT use specific feature counts
(480, 13, 184) as hero or primary content. These numbers change
continuously during development. Use capability descriptions as
primary content. Metrics may appear as supporting detail only.

**Page sections (in order):**
1. Navigation (shared)
2. Page Hero
3. What ENGAGE Does
4. Module Breakdown
5. Multi-User Command Architecture  ← NEW
6. Mission Workflows
7. AI Intelligence Layer
8. Standards & Interoperability
9. User Roles
10. Key Differentiators
11. CTA Block
12. Footer (shared)

---

## Section 01 — Page Hero

**Component:** src/components/sections/engage/EngageHero.tsx
**Type:** Full Bleed Hero — shorter than homepage (70vh)
**Background:** Dark — Slate Navy with imagery overlay

**Layout:**
```
[70vh — dark overlay on background]
  [Content — vertically centered, left-aligned, max 800px]
    EYEBROW
    HEADLINE
    FULL NAME
    BODY
    CTA
  [/Content]
[/70vh]
```

**Background:**
- Abstract dark tactical map / grid overlay imagery
- Overlay: `linear-gradient(135deg, rgba(15,22,35,0.95) 0%,
  rgba(15,22,35,0.7) 100%)`
- Subtle grid line pattern at 5% opacity (CSS background-image grid)

**Content:**
```
EYEBROW:   "Uraan AI Flagship Platform"
           (11px Inter 500 uppercase — Arctic White #C8D8E8
            0.14em letter-spacing)

HEADLINE:  "ENGAGE"
           (96px Space Grotesk 800 — White #FFFFFF
            letter-spacing: -0.03em)

FULL NAME: "Enhanced Network for Global Awareness
            and Guided Engagements"
           (20px Space Grotesk 500 — rgba(255,255,255,0.55)
            letter-spacing: -0.01em)

BODY:      "A self-contained, AI-powered C4ISR platform built
            for defense forces, border agencies, and government
            operators. Complete command, control, intelligence,
            and UAV mission management — from a single, unified
            interface that works in any environment."
           (18px Inter 400 — rgba(255,255,255,0.7) — max 600px)

CTA:       [Get in Touch →]
           → /contact/engage
           bg: #C8D8E8  text: #0F1623
           (primary accent button)
```

**Animation (on page load):**
```
0ms    Background fades in (fadeIn 1.0s)
150ms  Eyebrow slideRight (0.4s)
300ms  "ENGAGE" headline scaleUp + fadeUp (0.8s)
550ms  Full name fadeUp (0.5s)
700ms  Body fadeUp (0.5s)
900ms  CTA scaleUp (0.4s)
```

---

## Section 02 — What ENGAGE Does

**Component:** src/components/sections/engage/WhatEngageDoes.tsx
**Background:** White `#FFFFFF`
**Padding:** 120px top and bottom

**Job:** Describe ENGAGE's capability in plain operational language.
No metrics table. No feature counts. Three core capability statements
that any procurement officer or evaluator can immediately understand.

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE + BODY  (centered — max 800px)
  [3-column capability statements]
    [Statement × 3]
  [/3-column]
[/Max 1280px]
```

**Header (centered):**
```
LABEL:    "The Platform"

HEADLINE: "One platform.
           Every mission."
          (40px Space Grotesk 700 — centered)

BODY:     "ENGAGE is a modular, self-contained C4ISR platform
           that gives operators complete command, control, and
           intelligence capability — from a single interface
           that works in any environment, connected or not."
          (18px Inter 400 — centered — max 680px)
```

**Capability statements (3 — equal columns):**

Each statement:
```
[Border-top: 2px solid — accent color]
[Padding-top: 24px]
  [Number — 48px Space Grotesk 800 — accent color]
  [Statement — 16px Space Grotesk 700 — #0F1623 — mt 12px]
  [Body — 14px Inter 400 — #5A6464 — mt 8px — lh 1.6]
```

```
STATEMENT 1 — color #4A9FD4
Number:    "C4ISR"
Title:     "Complete command and control"
Body:      "From situational awareness and ORBAT
            management to live mission execution —
            ENGAGE covers the full command cycle
            in a single unified interface."

STATEMENT 2 — color #00E87F
Number:    "UAV"
Title:     "Full fleet command"
Body:      "Plan, launch, and control unmanned aerial
            vehicles across 30+ platforms — including
            autonomous swarm operations and sim-to-real
            mission execution."

STATEMENT 3 — color #9B6DFF
Number:    "AI"
Title:     "Intelligence at every layer"
Body:      "AI-native decision support, threat analysis,
            and natural language query — embedded across
            every module, not bolted on as an afterthought."
```

**Animation:**
- Header: fadeUp stagger, centered
- Statements: staggerContainer — fadeUp, stagger 0.12s

---

## Section 03 — Module Breakdown

**Component:** src/components/sections/engage/ModuleBreakdown.tsx
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE + BODY  (left-aligned)
  [Module grid — 2 columns desktop, 1 column mobile]
    [Module card × 6]
  [/Module grid]
[/Max 1280px]
```

**Header:**
```
LABEL:    "Platform Modules"

HEADLINE: "Six modules.
           One unified platform."
          (40px Space Grotesk 700)

BODY:     "Every module operates as part of a single integrated
           system. Clients activate only the modules relevant
           to their mission. All data — shared in real time
           across every active module."
          (16px Inter 400 — max 600px)
```

**Module cards (6 total — 2 col grid):**

Each card anatomy:
```
[White card — border 1px #D8DCD8 — border-radius 12px]
  [Top strip — 4px height — accent color per module]
  [Padding: 28px]
    [Icon — 40px — module accent color]
    [Module name — 20px Space Grotesk 700 — Slate Navy]
    [Tag — "ENGAGE [Name]" — text-label — muted]
    [Divider — 1px #D8DCD8 — margin 16px 0]
    [Description — 14px Inter 400 — secondary]
    [Feature count — "X Features" — 12px Inter 500 — muted]
    [Capability list — 3-4 bullet items — 13px Inter 400]
  [/Padding]
[/White card]
```

**Module definitions:**

```
MODULE 1 — ENGAGE COMMAND
Accent color: #4A9FD4 (Intel Blue)
Icon: [command / terminal]
Name: "ENGAGE Command"
Tag: "C4ISR · Battle Management"
Description: "Centralized mission command interface for operational
  leadership. Real-time asset tracking, ORBAT management, force
  planning, and multi-user collaborative operations."
Feature count: "64 Features"
Capabilities:
  · Real-time situational awareness
  · ORBAT visualization and management
  · Multi-user collaborative command
  · Role-based access and authority

MODULE 2 — ENGAGE EYES
Accent color: #00E87F (Signal Green)
Icon: [eye / camera]
Name: "ENGAGE Eyes"
Tag: "UAV · Drone Operations"
Description: "Full UAV fleet command and control. Mission planning,
  real-time telemetry, swarm operations, and support for 30+
  drone platforms across fixed-wing, rotary, and VTOL."
Feature count: "107 Features"
Capabilities:
  · Fleet management and telemetry
  · Autonomous mission planning
  · Swarm coordination
  · 30+ drone platform support

MODULE 3 — ENGAGE TERRA
Accent color: #C8D8E8 (Arctic White)
Icon: [map / globe]
Name: "ENGAGE Terra"
Tag: "GIS · Geospatial Analysis"
Description: "Advanced 2D and 3D mapping with full geospatial
  analysis capabilities. Viewshed analysis, terrain profiling,
  range rings, and measurement tools for operational planning."
Feature count: "83 Features"
Capabilities:
  · CesiumJS 3D globe + OpenLayers 2D
  · Viewshed and terrain analysis
  · NATO MIL-STD-2525D symbology
  · Drawing, annotation, and geometry tools

MODULE 4 — ENGAGE HORIZON
Accent color: #E8A020 (Command Amber)
Icon: [cube / layers]
Name: "ENGAGE Horizon"
Tag: "3D Visualization · Simulation"
Description: "Full mission simulation environment with 3D terrain
  generation, scenario management, timeline playback, and
  combat simulation. Plan in simulation — execute on live assets."
Feature count: "37 Features"
Capabilities:
  · 3D scenario generation and playback
  · Sim-to-real mission execution
  · Combat and training simulation
  · Timeline and phase management

MODULE 5 — ENGAGE SHIELD
Accent color: #E84040 (Alert Red)
Icon: [shield / radar]
Name: "ENGAGE Shield"
Tag: "Air & Missile Defense · IAMD"
Description: "Integrated Air and Missile Defense management.
  Multi-radar fusion, ballistic and hypersonic threat tracking,
  weapon-target pairing, and engagement authority workflows."
Feature count: "37+ Features"
Capabilities:
  · Multi-radar sensor fusion
  · Ballistic and hypersonic tracking
  · Weapon-target pairing
  · Engagement authority and sequencing

MODULE 6 — ENGAGE INTEL
Accent color: #9B6DFF (Purple — unique to this module)
Icon: [brain / cpu]
Name: "ENGAGE Intel"
Tag: "AI Intelligence · Decision Support"
Description: "The AI intelligence layer spanning every module.
  Mission planning AI, threat analysis, force planning, document
  intelligence, and natural language query across all platform data."
Feature count: "184 AI Features"
Capabilities:
  · Natural language tactical queries
  · AI-assisted mission planning
  · Threat analysis and prediction
  · Document intelligence and reporting
```

**Card hover state:**
- `translateY(-4px)` + `box-shadow: 0 16px 40px rgba(15,22,35,0.10)`
- Top accent strip brightens 10%
- Transition: 200ms ease

**Animation:**
- Header: fadeUp stagger
- Cards: staggerContainer — fadeUp, stagger 0.1s per card

---

---

## Section 04 — Multi-User Command Architecture

**Component:** src/components/sections/engage/CommandArchitecture.tsx
**Type:** Split Section (design-spec.md §04 Type B)
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Job:** Explain ENGAGE's multi-user, head-office-down command
architecture. This is a key differentiator — the platform is not
just a tool for one operator, it is a networked command system
where HQ has full visibility of every agent and every action.

**Layout:**
```
[Two column — 50/50 — max 1280px]
  Left (text):
    LABEL
    HEADLINE
    BODY
    CAPABILITY LIST

  Right (visual):
    COMMAND HIERARCHY DIAGRAM
[/Two column]
```

**Left content:**
```
LABEL:    "Command Architecture"

HEADLINE: "Full visibility.
           At every level."
          (40px Space Grotesk 700)

BODY:     "ENGAGE operates as a fully networked command system.
           The head office sees everything — every agent, every
           user, every action — in real time. Field operators
           see only what their role permits. Every decision,
           every movement, every mission execution is logged,
           tracked, and available for review."
          (16px Inter 400 — max 520px)

CAPABILITY LIST (5 items — icon + title + description):

  [eye]         "Real-time user tracking"
                "Head office sees every agent and user
                 on the system — location, status, and
                 current activity — at all times."

  [activity]    "Live mission execution visibility"
                "Watch missions unfold in real time —
                 UAV telemetry, unit movements, and
                 engagement activity across all teams."

  [clock]       "Full operational history"
                "Every action taken by every user is
                 logged with a timestamped audit trail.
                 Nothing is unrecorded."

  [shield]      "Role-based access hierarchy"
                "From Commander to field operator —
                 each role has precisely scoped access.
                 Authority flows top-down, with full
                 approval workflows."

  [users]       "Multi-user simultaneous operations"
                "Multiple operators work on the same
                 operational picture simultaneously.
                 Changes propagate in real time across
                 all connected users."
```

**Right — Command Hierarchy Diagram:**
Visual SVG diagram showing the command chain:

```
[HEAD OFFICE / COMMAND CENTER]
        ↓ full visibility
  [COMMANDER]  ←→  [INTELLIGENCE ANALYST]
        ↓
[OPERATIONS OFFICER]
   ↙         ↘
[UAV OPERATOR] [FIRE SUPPORT OFFICER]
```

Diagram styling:
- Nodes: White cards, 1px #D8DCD8 border, border-radius 8px
- Command node (HQ): Slate Navy bg, white text — largest
- Role nodes: White bg, Slate Navy text
- Arrows: 1px solid #C8D8E8 with arrowheads
- "Full visibility" annotation: 11px Inter — muted — on arrow
- Diagram animates nodes in top→bottom, stagger 0.15s

**Animation:**
- Left: slideRight 0.6s
- Right diagram: slideLeft 0.6s, delay 0.15s
- Each diagram node: scaleUp, stagger 0.12s top to bottom

---

## Section 05 — Mission Workflows

**Component:** src/components/sections/engage/MissionWorkflows.tsx
**Background:** White `#FFFFFF`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE + BODY  (centered)
  [Workflow — 4 steps — horizontal on desktop, vertical on mobile]
    [Step → connector → Step → connector → Step → connector → Step]
  [/Workflow]
  [Workflow detail panels — tab-switched below diagram]
[/Max 1280px]
```

**Header (centered):**
```
LABEL:    "Mission Workflows"

HEADLINE: "From awareness to execution."
          (40px Space Grotesk 700 — centered)

BODY:     "ENGAGE supports four distinct mission workflows —
           each designed around how operators actually work,
           from building the picture to executing the mission."
          (16px Inter 400 — centered — max 560px)
```

**Workflow diagram — 4 steps with connectors:**
```
[01 SITUATIONAL]  ——→  [02 PLANNING]  ——→  [03 EXECUTION]  ——→  [04 ANALYSIS]
  AWARENESS                                   & CONTROL          & REPORTING
```

Step node anatomy:
```
[Circle — 56px — Slate Navy border 2px]
  [Number — 13px Space Grotesk 700 — Slate Navy]
[/Circle]
[Step name — 14px Space Grotesk 700 — Slate Navy — centered below]
[Step sub — 12px Inter 400 — muted — centered]
```

Connector: `2px dashed #D8DCD8` — animates from `scaleX 0→1`
on scroll entry, staggered left to right.

Active step: circle fills Slate Navy, number turns white.

**Workflow detail panels (tab-switched):**
Clicking a step node reveals a detail panel below:

```
WORKFLOW 1 — SITUATIONAL AWARENESS
  "Build the operational picture"
  Capabilities in this workflow:
  · Mapping and layer management
  · Real-time asset and unit tracking
  · Military symbology and ORBAT display
  · Intelligence overlay and sensor feeds
  · Collaborative multi-user awareness

WORKFLOW 2 — MISSION PLANNING
  "Design the operation"
  Capabilities in this workflow:
  · Route and waypoint creation
  · Control measures and phase lines
  · UAV mission setup and preflight
  · Threat mapping and risk assessment
  · Simulation and rehearsal

WORKFLOW 3 — EXECUTION & CONTROL
  "Command the mission"
  Capabilities in this workflow:
  · Real-time UAV fleet command
  · Air and missile defense engagement
  · Multi-user role-based coordination
  · Live telemetry and status feeds
  · Dynamic retasking and replanning

WORKFLOW 4 — ANALYSIS & REPORTING
  "Assess and document"
  Capabilities in this workflow:
  · Terrain and visibility analysis
  · Measurement and range tools
  · Mission data export
  · Report generation
  · After-action review
```

Panel switch animation: crossfade (opacity 0→1, 200ms)

**Step 1 is active by default on page load.**

**Animation:**
- Header: fadeUp stagger
- Step nodes: staggerContainer, each scaleUp, stagger 0.15s
- Connectors: scaleX 0→1 after nodes, stagger 0.1s
- Detail panel: fadeIn on step click

---

## Section 06 — AI Intelligence Layer

**Component:** src/components/sections/engage/AILayer.tsx
**Type:** Split Section (design-spec.md §04 Type B)
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Two column — 50/50 — max 1280px]
  Left (visual):
    AI DOMAIN GRID
  Right (text):
    LABEL
    HEADLINE
    BODY
    DOMAIN LIST
    NOTE
[/Two column]
```

**Right column content:**
```
LABEL:    "AI Intelligence Layer"

HEADLINE: "184 AI features.
           Embedded, not added."
          (40px Space Grotesk 700)

BODY:     "AI is not a feature in ENGAGE — it is the substrate.
           Every module is built with AI capabilities from the
           ground up across eight intelligence domains. Operators
           get AI assistance at every stage of the mission cycle."
          (16px Inter 400)

DOMAIN LIST (8 items — icon + label):
  [brain]     Mission Planning AI
  [crosshair] Threat Analysis AI
  [users]     Force Planning AI
  [film]      Scenario AI
  [file-text] Document Intelligence
  [radio]     Tactical Data Link AI
  [cpu]       Decision Support
  [message]   Natural Language Query

NOTE:     "All AI operates offline-first — no cloud dependency
           required for core AI functions."
          (12px Inter 400 — italic — muted)
```

**Left column — AI Domain Grid:**
8 domain tiles in a 4×2 grid:
```
Each tile:
  [Icon — 20px — Slate Navy]
  [Domain name — 12px Inter 500 — Slate Navy]
  Background: White
  Border: 1px #D8DCD8
  border-radius: 8px
  padding: 16px
  Hover: border-color → #0F1623
```

Tiles animate in as staggerContainer, scaleUp, stagger 0.06s

**Animation:**
- Right column: slideLeft (from right), 0.6s
- Left grid: slideRight (from left), 0.6s, delay 0.15s

---

## Section 07 — Standards & Interoperability

**Component:** src/components/sections/engage/Standards.tsx
**Background:** White `#FFFFFF`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE + BODY  (left-aligned)
  [Standards table — full width]
  [Interop callout — full width]
[/Max 1280px]
```

**Header:**
```
LABEL:    "Standards & Interoperability"

HEADLINE: "Built to the standard.
           Interoperable by design."
          (40px Space Grotesk 700)

BODY:     "ENGAGE implements the full suite of NATO and
           international defense communication standards —
           ensuring interoperability with allied systems,
           legacy platforms, and multi-vendor environments."
          (16px Inter 400 — max 640px)
```

**Standards table:**
```
| Standard        | Full Name                                    | Domain              |
|-----------------|----------------------------------------------|---------------------|
| MIL-STD-2525D   | Common Warfighting Symbology                 | Military Symbology  |
| APP-6           | NATO Military Symbology for Land Based Sys   | Military Symbology  |
| MAVLink 1.0/2.0 | Micro Air Vehicle Link                       | UAV Communication   |
| STANAG 4586     | UAV Control System Interoperability          | UAV Integration     |
| CoT / ATAK      | Cursor on Target / Android Team Awareness    | Situational Aware.  |
| Link 16         | Tactical Data Link                           | Data Links          |
| PDL-17          | Pakistan Data Link 17                        | Data Links          |
| ROS2            | Robot Operating System 2                     | UAV Autonomy        |
| JTIDS           | Joint Tactical Info Distribution System      | Communications      |
```

Table styling:
```
Header row: bg #0F1623 — text white — 11px uppercase 0.1em
Body rows:  alternating bg #FFFFFF / #F4F6F4
Cell text:  13px Inter 400 — Slate Navy
Standard column: JetBrains Mono 400 (monospace — looks technical)
Border: 1px solid #D8DCD8
border-radius: 12px (on outer wrapper, not table)
```

**Interop callout (below table):**
```
[Dark card — bg #0F1623 — border-radius 12px — padding 32px]
  [Two column]
    Left:
      "ENGAGE operates natively alongside ATAK, CoT-based
       systems, NATO BMS platforms, and allied UAV fleets —
       no middleware required."
      (16px Inter 400 — White)

    Right:
      [Icon row: 4 protocol badges]
      [ATAK] [MAVLink] [Link 16] [CoT]
      Each badge: bg rgba(255,255,255,0.08)
                  border 1px rgba(255,255,255,0.15)
                  text: white — 12px Inter 500 uppercase
  [/Two column]
```

**Animation:**
- Header: fadeUp stagger
- Table: fadeUp, 0.6s, delay 0.2s (single block — no row stagger)
- Callout: fadeUp, 0.5s, delay 0.3s

---

## Section 08 — User Roles

**Component:** src/components/sections/engage/UserRoles.tsx
**Background:** Tactical Linen `#F0F2F0`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE  (left-aligned)
  [5 role cards — horizontal scroll on all viewports]
[/Max 1280px]
```

**Header:**
```
LABEL:    "Built for Operators"

HEADLINE: "Every role. One platform."
          (40px Space Grotesk 700)
```

**Role cards (5 — horizontal scroll):**

Each card: 240px wide, White, border 1px #D8DCD8,
border-radius 12px, padding 24px

```
CARD 1 — COMMANDER
  Icon: [crown / star]
  Title: "Commander"
  Badge: "Full Access"  (Signal Green badge)
  Description: "Complete platform access, situational
    awareness across all modules, and final approval
    authority over mission execution."
  Key access:
    · All modules active
    · Approval workflows
    · Strategic overview

CARD 2 — OPERATIONS OFFICER
  Icon: [clipboard / map]
  Title: "Operations Officer"
  Badge: "Mission Planning"
  Description: "End-to-end mission design and execution
    coordination — from route planning to live
    operational command."
  Key access:
    · Mission planning tools
    · Execution coordination
    · Control measures

CARD 3 — UAV OPERATOR
  Icon: [drone]
  Title: "UAV Operator"
  Badge: "ENGAGE Eyes"
  Description: "Dedicated UAV command interface — full
    fleet visibility, mission execution, telemetry
    monitoring, and swarm coordination."
  Key access:
    · Fleet command
    · Mission execution
    · Swarm operations

CARD 4 — INTELLIGENCE ANALYST
  Icon: [search / eye]
  Title: "Intelligence Analyst"
  Badge: "ISR · Analysis"
  Description: "Situational awareness, overlay management,
    sensor integration, annotation, and intelligence
    production from the operational picture."
  Key access:
    · ISR overlays
    · Annotation tools
    · Analysis workflows

CARD 5 — FIRE SUPPORT OFFICER
  Icon: [crosshair / target]
  Title: "Fire Support Officer"
  Badge: "ENGAGE Shield"
  Description: "Fire support planning, IAMD coordination,
    weapon-target pairing, and engagement sequence
    management."
  Key access:
    · Fire support planning
    · IAMD coordination
    · Engagement authority
```

**Scroll behaviour:**
- Cards scrollable horizontally — native scroll on all viewports
- `overflow-x: auto` — `scrollbar-width: none` (hidden scrollbar)
- Drag-to-scroll enabled (mouse drag on desktop)
- Fade mask on right edge indicating more content

**Animation:**
- Header: fadeUp
- Cards: staggerContainer — fadeUp, stagger 0.08s

---

## Section 09 — Key Differentiators

**Component:** src/components/sections/engage/Differentiators.tsx
**Background:** White `#FFFFFF`
**Padding:** 120px top and bottom

**Layout:**
```
[Max 1280px centered]
  LABEL + HEADLINE  (centered)
  [Differentiator grid — 3 col × 2 row]
    [Differentiator cell × 6]
  [/Differentiator grid]
[/Max 1280px]
```

**Header (centered):**
```
LABEL:    "Why ENGAGE"

HEADLINE: "Not legacy software.
           Not a point solution."
          (40px Space Grotesk 700 — centered)
```

**Differentiator cells (6 total):**

Cell anatomy:
```
[Border-left: 3px solid — accent color per item]
[Padding: 24px 24px 24px 28px]
  [Title — 16px Space Grotesk 700 — Slate Navy]
  [Body — 14px Inter 400 — secondary — margin-top 8px]
[/Padding]
```

```
CELL 1 — border: #4A9FD4
  Title: "Self-contained"
  Body:  "Full functionality in isolated and disconnected
          networks. No internet dependency for any core
          operation."

CELL 2 — border: #00E87F
  Title: "Offline-first"
  Body:  "Designed for GPS-denied, network-denied, and
          communications-degraded environments. Syncs
          automatically when connectivity is restored."

CELL 3 — border: #9B6DFF
  Title: "AI-native"
  Body:  "184 AI features built into every module from
          day one — not retrofitted. AI assists at every
          stage of the mission cycle."

CELL 4 — border: #E8A020
  Title: "Sim-to-real"
  Body:  "Plan and rehearse in simulation. Execute the
          exact same mission on live assets — on the
          same platform, without reconfiguration."

CELL 5 — border: #C8D8E8
  Title: "Modular by design"
  Body:  "Clients activate only the modules relevant to
          their mission. No forced adoption of unneeded
          capability."

CELL 6 — border: #E84040
  Title: "Multi-standard"
  Body:  "Native MAVLink, STANAG 4586, CoT, Link 16,
          and MIL-STD-2525D — interoperable with allied
          and legacy platforms out of the box."
```

**Animation:**
- Header: fadeUp, centered
- Cells: staggerContainer — fadeUp + slideRight,
  stagger 0.08s left-to-right, top-to-bottom

---

## Section 10 — CTA Block

**Component:** Reuses shared CTABlock.tsx
**Background:** Slate Navy `#0F1623`
**Padding:** 120px top and bottom

**Content (ENGAGE-specific copy):**
```
LABEL:    "Access ENGAGE"

HEADLINE: "ENGAGE is available by
           invitation only."
          (48px Space Grotesk 800 — White — centered)

BODY:     "Access to the ENGAGE platform is granted following
           a direct conversation and approval process.
           Reach out to begin."
          (16px Inter 400 — rgba(255,255,255,0.6) — centered)

PRIMARY:  [Get in Touch]
          → /contact/engage
          bg: #C8D8E8  text: #0F1623

SECONDARY: ← Back to Products
           → /products
           (text link — rgba(255,255,255,0.4))
```

---

## SEO Metadata

```tsx
// src/app/products/engage/page.tsx

export const metadata = {
  title: 'ENGAGE Platform | Uraan AI',
  description: 'ENGAGE is Uraan AI\'s flagship C4ISR platform — ' +
    'complete command, control, intelligence, and UAV mission ' +
    'management in a single unified interface. Available globally.',
  openGraph: {
    title: 'ENGAGE — C4ISR Platform | Uraan AI',
    description: 'Full-stack C4ISR, UAV command, battle
      visualization, and AI intelligence in one platform.',
    url: 'https://uraanai.com/products/engage',
    images: [{ url: '/brand/og-image.png', width: 1200, height: 630 }],
  },
}
```

---

## Implementation Notes for Claude Code

1. All section components in `src/components/sections/engage/`
2. Module accent colors defined as a `MODULE_COLORS` constant in
   `src/lib/engage-constants.ts` — import in all engage components
3. Standards table: use a plain HTML `<table>` with CSS styling —
   not a third-party table library
4. Workflow tabs: use React `useState` for active step — no library needed
5. User role cards: implement drag-to-scroll with
   `onMouseDown` / `onMouseMove` handlers in the card container
6. AI domain grid tiles: exact 4×2 layout — use CSS Grid
   `grid-template-columns: repeat(4, 1fr)` on desktop,
   `repeat(2, 1fr)` on mobile
7. Module cards: `grid-template-columns: repeat(2, 1fr)` desktop,
   `1fr` mobile
8. Interop callout: the 4 protocol badges are text-only — no logos
   (avoid any trademark issues)
9. Feature count numbers in module cards: animate count-up
   on scroll entry using `<CountUp>` component — these are
   supporting detail only, not hero content
10. No external links anywhere on this page — if any CTA is found
    pointing outside uraanai.com, it is a build error
11. All CTAs on this page route to /contact/engage — not /contact

---

*Uraan AI ENGAGE Product Page Specification v1.1 — specs/engage-spec.md*
*Updated: multi-user command section added, hero metrics removed,
platform at a glance replaced with capability narrative, contact
URLs updated to /contact/engage*
