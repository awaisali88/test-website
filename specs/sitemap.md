# Uraan AI — Website Sitemap
**Version 1.2 — April 2026**
*specs/sitemap.md*

---

## Site Overview

**Domain:** uraanai.com
**Framework:** Next.js 14 App Router
**Mode:** Marketing site (light mode — Tactical Linen #F0F2F0)
**Access policy:** ENGAGE is an information-only listing on this site.
No links to the ENGAGE app, docs, or any external ENGAGE URL appear
anywhere on uraanai.com. All access requests go through /contact only.

---

## Route Structure

```
uraanai.com/
│
├── /                          → Home
├── /about                     → Company
├── /products                  → Products (portfolio index)
│   └── /products/engage       → ENGAGE Platform (deep dive)
├── /capabilities              → What We Build
├── /verticals                 → Who We Serve
├── /technology                → How We Build It
├── /investors                 → Investors
└── /contact                   → Contact
```

---

## Page Definitions

---

### / — Home

**Job:** Make any visitor — investor, procurement officer, government client,
or press — immediately understand that Uraan AI is a serious, full-stack
defense technology company. Not a drone startup. Not a software vendor.
A systems company.

**Sections (in order):**
1. Hero
2. What We Are (positioning statement)
3. ENGAGE Platform Preview
4. Key Numbers
5. Client Verticals Strip
6. Competitive Positioning
7. CTA Block

**Primary CTA:** Learn About ENGAGE → /products/engage
**Secondary CTA:** Get in Touch → /contact

---

### /about — Company

**Job:** Tell the founding story, establish regional ambition, and build
institutional credibility for defense and government clients.

**Sections (in order):**
1. Mission & Vision
2. Founding Story
3. The Uraan Advantage (vertical integration explanation)
4. Pakistan & South Asia — Sovereign Technology
5. Comparable Companies (positioning without naming competitors
   as "better than")
6. Team (placeholder — to be filled when ready)
7. CTA → /contact

**Primary CTA:** Partner with us → /contact

---

### /products — Product Portfolio Index

**Job:** Establish that Uraan AI is a platform company, not a
single-product shop. ENGAGE is the flagship. More will follow.

**Sections (in order):**
1. Portfolio Header ("One Platform. Every Mission.")
2. ENGAGE Card (featured — full width)
3. Coming Soon placeholder cards (2 slots — unnamed, no details)
4. Platform Philosophy (why modular, why in-house)

**Primary CTA:** Learn About ENGAGE → /products/engage

---

### /products/engage — ENGAGE Platform

**Job:** The most detailed page on the site. Give any procurement officer,
government evaluator, or investor enough depth to understand what ENGAGE
is and compel them to make contact. No links out. No self-serve access.
Every exit from this page goes to /contact.

**Sections (in order):**
1. Platform Hero ("Enhanced Network for Global Awareness
   and Guided Engagements")
2. Platform at a Glance (key metrics: 480 features, 13 modules,
   184 AI features, 4 mission workflows)
3. Module Breakdown (6 modules — named, described, iconified)
   - ENGAGE Command    → C4ISR / Battle Management
   - ENGAGE Eyes       → UAV & Drone Operations
   - ENGAGE Terra      → GIS & Geospatial Analysis
   - ENGAGE Horizon    → 3D Visualization & Simulation
   - ENGAGE Shield     → Integrated Air & Missile Defense
   - ENGAGE Intel      → AI Intelligence Layer
4. Mission Workflows (4 workflows — visual flow diagram)
   - Situational Awareness
   - Mission Planning
   - Execution & Control
   - Analysis & Reporting
5. AI Layer Deep Dive (184 features, 8 domains)
6. Standards & Interoperability
   (MAVLink, STANAG 4586, CoT, Link 16, MIL-STD-2525D)
7. User Roles
8. Key Differentiators vs Legacy Platforms
9. Contact CTA ("Interested in ENGAGE? Get in touch.")

**Primary CTA:** Get in Touch → /contact
**No external links. No demo URL. No documentation link.**
**Access to ENGAGE is granted only after direct contact and approval.**

---

### /capabilities — What We Build

**Job:** Explain the full-stack vertical integration story.
Hardware → firmware → software → platform. All in-house.

**Sections (in order):**
1. Capabilities Header
2. C4ISR Stack (Command, Control, Comms, Computers, Intelligence)
3. UAV Division
   - Hardware (airframes, propulsion, structures)
   - Onboard systems (EO/IR, payloads, datalinks)
   - Ground Control Systems
   - Mission Control Software
4. Battle Management & C2 Layer
5. Vertical Integration Diagram
   (hardware at base → firmware → software → platform at top)
6. Why In-House Matters (no third-party dependency,
   no export license risk, full stack ownership)

**Primary CTA:** Learn About ENGAGE → /products/engage

---

### /verticals — Who We Serve

**Job:** Show the breadth of Uraan AI's applicability without
diluting the defense-first positioning.

**Sections (in order):**
1. Verticals Header
2. Vertical Cards Grid (7 verticals)
   - Defense & Military (featured — largest card)
   - Border Management
   - Municipal Government
   - Agriculture
   - Search & Rescue
   - Logistics & Delivery
   - Private Enterprise
3. Modular Platform Callout
   ("Every client activates only the modules they need")
4. CTA → /contact

**Primary CTA:** Discuss your use case → /contact

---

### /technology — How We Build It

**Job:** Establish technical credibility with engineering and
procurement audiences who evaluate platforms.

**Sections (in order):**
1. Technology Header
2. Architecture Principles
   - Offline-first / disconnected network operation
   - GPS-denied operation capable
   - Edge computing
   - AI-native (not bolted on)
3. Sim-to-Real Pipeline (visual — plan in sim, execute on live assets)
4. Standards Compliance
   (full table: MAVLink 1.0/2.0, STANAG 4586, CoT/ATAK,
   Link 16, MIL-STD-2525D, APP-6, ROS2)
5. Security Architecture (high level — no sensitive details)
6. Contact CTA

**Primary CTA:** Get in Touch → /contact
**Note:** No frontend, backend, or implementation stack details on this page.
Tech stack specifics belong to the ENGAGE product site — not uraanai.com.

---

### /investors — Investors

**Job:** Make a qualified investor stop and request a conversation.
Communicate scale of opportunity, depth of execution, and
selective access. No public pitch deck.

**Sections (in order):**
1. Investors Header (restrained — not a fundraising banner)
2. The Market Opportunity
   - South Asia defense market size and growth
   - Regional sovereignty shift (why now)
   - The gap Western vendors cannot fill
   - Export restriction advantage
3. What We Are Building
   - Full-stack vertical integration (the Baykar/Anduril model)
   - ENGAGE platform traction summary
   - Build stage and what exists today
4. The Moat
   - In-house hardware + software — no dependency on third parties
   - South Asian cost advantage (dev + manufacturing)
   - First-mover in sovereign C4ISR for the region
5. Comparable Outcomes
   - Baykar (valuation reference)
   - Anduril (funding trajectory reference)
   - Palantir (platform model reference)
6. Contact IR
   - Single email or form — gated, no public deck
   - CTA: "Request an Introduction"

**Primary CTA:** Request an Introduction → /contact?type=investor
**Tone:** Established. Selective. Not pitching — presenting.
**No public deck link. No funding amount mentioned.**

---

### /contact — Contact

**Job:** Route every type of inquiry to the right destination
cleanly and professionally.

**Sections (in order):**
1. Contact Header
2. Inquiry Type Selector (5 options)
   - ENGAGE Platform Inquiry  ← primary — most common inquiry
   - Government / Procurement
   - Partnership
   - Investor Relations
   - Press & Media
3. Contact Form (fields change based on inquiry type)
4. Direct contacts (email addresses per department — optional)
5. Location (Pakistan / Lahore — optional)

---

## Navigation Structure

### Primary Nav (uraanai.com)
```
[Eagle Logo + Uraan AI]    Products    Capabilities    Verticals
                           Technology  Investors       Contact
```

### Mobile Nav
Hamburger → full-screen overlay with same links.

### Footer
```
Column 1: Logo + tagline + social links
Column 2: Products (→ /products, → /products/engage)
Column 3: Company (→ /about, → /technology, → /capabilities)
Column 4: Connect (→ /investors, → /contact, → /careers)
Bottom bar: © 2026 Uraan AI. All rights reserved. | Privacy | Terms
```

---

## Global CTA Rule

**Every CTA on every page points to /contact only.**
No page on uraanai.com links to any external URL, subdomain,
application, or documentation system.

| What was removed | Why |
|---|---|
| app.engage.uraanai.com | Access is gated — by approval only |
| docs.engage.uraanai.com | Not publicly accessible |
| "Request Access" buttons | Implies self-serve — incorrect |
| "View Documentation" links | Docs are not public |
| "Try ENGAGE" / "Get a Demo" | No self-serve demo exists |

---

## URL Conventions

| Pattern | Example |
|---|---|
| Pages | /about, /contact |
| Products | /products/engage |
| Contact with type | /contact?type=investor |

---

## Pages NOT in Scope (Phase 1)

These are acknowledged but not built in this sprint:

| Page | Notes |
|---|---|
| /careers | Single holding page only — "We're hiring. Get in touch." |
| /press | Handled via Press & Media inquiry type on /contact |
| /blog | Phase 2 — after site is live |
| /partners | Phase 2 |

---

## Metadata Defaults

```
Default title:       Uraan AI — Command the Uncharted
Title template:      [Page Name] | Uraan AI
Default description: Uraan AI is South Asia's full-stack defense
                     technology company — building C4ISR systems,
                     UAVs, and the ENGAGE platform entirely in-house.
OG image:            /public/brand/og-image.png (1200×630)
Twitter card:        summary_large_image
```

---

*Uraan AI Website Sitemap v1.2 — specs/sitemap.md*
*Updated: Removed all implementation tech stack details — belongs to ENGAGE product site.*
*Next: specs/homepage-spec.md*