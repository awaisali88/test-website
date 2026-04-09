# Uraan AI Website — Claude Code Build Prompt
**Version 1.0 — April 2026**
*specs/claude-code-prompt.md*

---

## INSTRUCTIONS FOR USE

Copy everything between the START and END markers below and paste
it directly into Claude Code. Do not modify it before pasting.
Run this on a fresh branch called `feat/website-build`.

---

## ── START OF CLAUDE CODE PROMPT ──────────────────────────────

You are building the Uraan AI company website from scratch.
All specifications are already written and committed to this
repository under `/specs/`. Read every spec file before writing
a single line of code.

---

## STEP 0 — READ ALL SPECS FIRST

Before doing anything else, read these files in this order:

1. `/specs/sitemap.md`
2. `/specs/design-spec.md`
3. `/specs/homepage-spec.md`
4. `/specs/engage-spec.md`
5. `/specs/investors-spec.md`
6. `/specs/hardware-spec.md`
7. `/specs/research-spec.md`

Also read:
- `/brand/brand-guidelines.md`
- `/brand/design-tokens.json`
- `/brand/tailwind.brand.config.js`
- `/brand/brand-tokens.css`
- `/brand/logo-usage.md`

Do not proceed to Step 1 until you have read all of the above.

---

## STEP 1 — PROJECT SETUP

The Next.js 14 project scaffold already exists in this repository.
Confirm the following are in place before proceeding:

```
✓ Next.js 14 with App Router
✓ TypeScript
✓ Tailwind CSS configured
✓ /brand/tailwind.brand.config.js merged into tailwind.config.ts
✓ /brand/brand-tokens.css imported in src/app/layout.tsx
✓ Google Fonts loaded in root layout (Space Grotesk, Inter,
  JetBrains Mono)
✓ /public/brand/ folder contains both SVG logo files
```

If any of the above are missing, fix them before continuing.

---

## STEP 2 — INSTALL DEPENDENCIES

Run the following and confirm all install without errors:

```bash
npm install framer-motion
npm install lucide-react
npm install @types/node --save-dev
```

---

## STEP 3 — CREATE SHARED FOUNDATION FILES

Create these files before any page or section component.
They are imported by every component that follows.

### 3A — Animation Tokens
**File:** `src/lib/animation.ts`

Create this file with exactly the animation variants defined
in design-spec.md §05:
- EASING constants
- DURATION constants
- fadeUp variant
- staggerContainer variant
- fadeIn variant
- slideRight variant
- slideLeft variant
- scaleUp variant

### 3B — ScrollReveal Component
**File:** `src/components/ui/ScrollReveal.tsx`

Build exactly as specified in design-spec.md §05.
Accepts: children, variant, delay, className props.
Uses Framer Motion useInView with `once: true, margin: '-80px'`.
Must include useReducedMotion hook — if true, skip transforms,
keep only opacity transitions.

### 3C — CountUp Component
**File:** `src/components/ui/CountUp.tsx`

Animates from 0 to a final numeric value on scroll entry.
Props: value (number), suffix (string, optional), duration (ms).
Duration: 800ms default. Easing: ease-out.
Triggers on useInView — once only.
Must handle non-numeric display values like "Zero", "First",
"None", "Global" — these are passed as strings and displayed
as-is with no animation.

### 3D — Button Component
**File:** `src/components/ui/Button.tsx`

Two variants: primary and ghost.
Light mode primary: bg `#0F1623`, text `#F0F2F0`.
Dark mode primary (on dark sections): bg `#C8D8E8`, text `#0F1623`.
Ghost: transparent bg, border `1px solid currentColor`.
All buttons: hover translateY(-1px), active scale(0.98).
Accept: href (renders as <a>), onClick, variant, size, className.

### 3E — SectionLabel Component
**File:** `src/components/ui/SectionLabel.tsx`

Renders the uppercase category label used above every headline.
Styling: 11px Inter 500, letter-spacing 0.12em, uppercase,
color `var(--text-muted)`.
Accepts: children, className, light (boolean — for use on
dark backgrounds, sets color to rgba(255,255,255,0.5)).

### 3F — Badge Component
**File:** `src/components/ui/Badge.tsx`

Variants: success, warning, danger, info, neutral.
Matches status badge spec in brand-guidelines.md §06.
10px Inter 500, uppercase, 0.14em letter-spacing.
Accepts: children, variant, className.

### 3G — Card Component
**File:** `src/components/ui/Card.tsx`

Base card with two modes: light and dark.
Light: bg white, border `1px solid #D8DCD8`, radius 12px,
shadow-light-sm, hover shadow-light-md + translateY(-4px).
Dark: bg `#141D2E`, border `1px solid #2A3A5C`, radius 12px.
Accepts: children, variant, className, onClick.

### 3H — Data Files
**File:** `src/data/research-areas.ts`
**File:** `src/data/research-examples.ts`
**File:** `src/data/hardware-categories.ts`

Create these as TypeScript data files with typed interfaces.
Populate with the content defined in research-spec.md and
hardware-spec.md. These files make content editable without
touching component code.

### 3I — Page Transition Wrapper
**File:** `src/components/layout/PageTransition.tsx`

Wraps page content with Framer Motion entrance animation.
Spec: design-spec.md §09.
opacity 0→1, y 8→0, duration 0.3s, ease [0.25, 0.1, 0.25, 1].

---

## STEP 4 — BUILD SHARED LAYOUT COMPONENTS

### 4A — Navigation
**File:** `src/components/layout/Nav.tsx`

Build exactly as specified in homepage-spec.md §01.

Links (in order): Products, Hardware, Capabilities, Verticals,
Research, About, Investors.
Right side: Contact button → /contact.

Behaviour:
- Default: transparent bg, Slate Navy `#0F1623` text
- After 80px scroll: `rgba(240,242,240,0.92)` bg +
  `backdrop-filter: blur(12px)` +
  `border-bottom: 1px solid rgba(216,220,216,0.6)`
- Transition: 250ms ease on background and border
- Active route: border-bottom 2px solid `#C8D8E8`
- Mobile: hamburger → full-screen Slate Navy overlay
  with links stagger-animated in from right

Use Next.js usePathname() to detect active route.
Use useScroll from Framer Motion for scroll detection.

Logo: Eagle SVG from /public/brand/eagle-monogram-white.svg
loaded as <Image> component, 32px height, beside "Uraan AI"
wordmark in Space Grotesk 800.

### 4B — Footer
**File:** `src/components/layout/Footer.tsx`

Build exactly as specified in homepage-spec.md §10.
4-column layout. Background `#0A0D16`.
All link lists from the sitemap — use Next.js Link components.
Social icons: LinkedIn and Twitter/X from Lucide.
Bottom bar: copyright + Privacy + Terms links.

---

## STEP 5 — BUILD THE ROOT LAYOUT

**File:** `src/app/layout.tsx`

```tsx
import { LazyMotion, domAnimation } from 'framer-motion'

// Must include:
// - Google Fonts import (Space Grotesk, Inter, JetBrains Mono)
// - brand-tokens.css import
// - <Nav /> component
// - <Footer /> component
// - <PageTransition> wrapper around {children}
// - <LazyMotion features={domAnimation}> at root
// - metadata defaults from sitemap.md §Metadata Defaults
```

---

## STEP 6 — BUILD PAGES IN THIS ORDER

Build one page at a time. Complete each page fully before
moving to the next. Each page must be visually complete,
all animations working, and all links routing correctly
before you proceed.

### Page order:
```
1. / (Homepage)
2. /products
3. /products/engage
4. /hardware
5. /research
6. /about          (use sitemap.md for structure — no deep spec)
7. /capabilities   (use sitemap.md for structure — no deep spec)
8. /verticals      (use sitemap.md for structure — no deep spec)
9. /technology     (use sitemap.md for structure — no deep spec)
10. /investors
11. /contact       (hub page + all 4 sub-routes)
12. /careers       (simple page — sitemap.md only)
```

For pages 6–9 (about, capabilities, verticals, technology),
no deep spec file exists. Build using:
- The section list from sitemap.md
- The design language from design-spec.md
- The brand system from brand-guidelines.md
- Apply the same animation patterns as specced pages

---

## STEP 7 — BUILD HOMEPAGE

**File:** `src/app/page.tsx`
**Spec:** `specs/homepage-spec.md`
**Section components:** `src/components/sections/`

Build each section as a standalone component.
Import and compose them in page.tsx.

Section components to create:
```
src/components/sections/Hero.tsx
src/components/sections/MissionStatement.tsx
src/components/sections/WhatWeBuild.tsx
src/components/sections/WhoWeServe.tsx
src/components/sections/GeographicReach.tsx
src/components/sections/ResearchCallout.tsx
src/components/sections/CompanyStats.tsx
src/components/sections/CTABlock.tsx
```

For the WorldMap component referenced in GeographicReach:
**File:** `src/components/ui/WorldMap.tsx`
Use a simplified static SVG world map.
Source a royalty-free SVG world map outline and embed inline.
Apply fill colours per spec: South Asia, Middle East,
Southeast Asia as Arctic White tints, rest of world near-zero.
Region fills animate in on scroll entry (stagger 0.2s each).

For CompanyStats — placeholder values during development:
```
"15+" — "Years collective R&D experience"
"8"   — "Defense & intelligence domains covered"
"12+" — "International standards implemented"
"3"   — "Active research programs"
```
Store in a constants file. Mark with TODO comment for Awais
to confirm before launch.

---

## STEP 8 — BUILD ENGAGE PAGE

**File:** `src/app/products/engage/page.tsx`
**Spec:** `specs/engage-spec.md`
**Section components:** `src/components/sections/engage/`

Section components to create:
```
src/components/sections/engage/EngageHero.tsx
src/components/sections/engage/WhatEngageDoes.tsx
src/components/sections/engage/ModuleBreakdown.tsx
src/components/sections/engage/CommandArchitecture.tsx
src/components/sections/engage/MissionWorkflows.tsx
src/components/sections/engage/AILayer.tsx
src/components/sections/engage/Standards.tsx
src/components/sections/engage/UserRoles.tsx
src/components/sections/engage/Differentiators.tsx
```

For CommandArchitecture — command hierarchy diagram:
**File:** `src/components/ui/CommandHierarchy.tsx`
Build as inline SVG React component.
Nodes animate top→bottom stagger 0.15s on scroll entry.

For MissionWorkflows — tab state:
Use React useState for active workflow tab.
Default: Workflow 1 active on load.
Tab switch: crossfade 200ms on detail panel.

Module accent colors — define as a constant:
**File:** `src/lib/engage-constants.ts`
```ts
export const MODULE_COLORS = {
  command: '#4A9FD4',
  eyes:    '#00E87F',
  terra:   '#C8D8E8',
  horizon: '#E8A020',
  shield:  '#E84040',
  intel:   '#9B6DFF',
}
```

Standards table: plain HTML <table> with CSS.
Standard code column uses JetBrains Mono font.
"By Agreement" cells: add <Lock size={12}> Lucide icon.

User role cards: horizontal scroll container.
Implement drag-to-scroll with mousedown/mousemove handlers.
Hide scrollbar: scrollbar-width: none + -webkit-scrollbar: none.
Add right-edge fade mask using CSS gradient overlay.

---

## STEP 9 — BUILD HARDWARE PAGE

**File:** `src/app/hardware/page.tsx`
**Spec:** `specs/hardware-spec.md`
**Section components:** `src/components/sections/hardware/`

Section components to create:
```
src/components/sections/hardware/HardwareHero.tsx
src/components/sections/hardware/OperatingModes.tsx
src/components/sections/hardware/ProductCategories.tsx
src/components/sections/hardware/Interoperability.tsx
src/components/sections/hardware/CustomDevelopment.tsx
src/components/sections/hardware/WhyHardwareMatters.tsx
```

For ProductCategories — alternating split layout:
Each category is a full-width two-column split.
Even categories: text left, visual right.
Odd categories: visual left, text right.
Separated by border-bottom 1px `#D8DCD8`.
Each triggers slideRight/slideLeft on scroll entry.

For CustomDevelopment — development flow diagram:
**File:** `src/components/ui/DevelopmentFlow.tsx`
Vertical flow SVG with 5 nodes and connecting arrows.
Nodes animate top→bottom, stagger 0.15s.

For Interoperability — standards table:
Same pattern as engage-spec Standards table.
"By Agreement" entries use Lock icon from Lucide.

Policy callout: uses Arctic White border and tint background.
CSS: `background: rgba(200,216,232,0.1)`,
`border: 1px solid #C8D8E8`.

---

## STEP 10 — BUILD RESEARCH PAGE

**File:** `src/app/research/page.tsx`
**Spec:** `specs/research-spec.md`
**Section components:** `src/components/sections/research/`

Section components to create:
```
src/components/sections/research/ResearchHero.tsx
src/components/sections/research/ResearchPhilosophy.tsx
src/components/sections/research/ResearchAreas.tsx
src/components/sections/research/ResearchToProduct.tsx
src/components/sections/research/Methodology.tsx
src/components/sections/research/Publications.tsx  (conditional)
```

Research area cards: pull data from `src/data/research-areas.ts`.
Status badge on each card: Active (success) / Completed (neutral).
"Contributes to" line: domain color + arrow prefix.

For ResearchToProduct phase flow:
Abstract the phase flow pattern into a reusable component:
**File:** `src/components/ui/PhaseFlow.tsx`
This component is also used on the ENGAGE MissionWorkflows.
Accepts: phases array, activePhase, onPhaseClick.

Publications section (Section 06):
Render conditionally — only if publications data exists.
Create `src/data/publications.ts` — empty array by default.
Component renders null if array is empty.

---

## STEP 11 — BUILD INVESTORS PAGE

**File:** `src/app/investors/page.tsx`
**Spec:** `specs/investors-spec.md`
**Section components:** `src/components/sections/investors/`

Section components to create:
```
src/components/sections/investors/InvestorsHero.tsx
src/components/sections/investors/MarketOpportunity.tsx
src/components/sections/investors/WhatWereBuilding.tsx
src/components/sections/investors/TheMoat.tsx
src/components/sections/investors/ComparableOutcomes.tsx
src/components/sections/investors/ContactIR.tsx
```

CRITICAL — metadata for this page must include:
```ts
robots: { index: false, follow: false }
```
Verify this is present before marking page complete.

Contact IR form: React controlled component with useState.
Fields: Full Name, Fund/Firm, Role, Investment Focus, Message.
On submit: POST to /api/contact with type: 'investor'.
On success: replace form with confirmation message inline.
No redirect. No page reload.

Comparable outcomes table:
Uraan AI row is a separate dark card below the table —
NOT a table row. It has `bg #0F1623`, `border-top 2px solid #C8D8E8`,
`border-radius 0 0 12px 12px` (continuing from table).

Disclaimer note below table:
11px Inter 400, muted, italic. Required — do not omit.

Build stage indicator in WhatWereBuilding:
6 phase dots connected by a horizontal line.
Phases 1–3: filled Signal Green.
Phase 4: active — Arctic White, pulsing opacity animation.
Phases 5–6: empty — muted border only.

---

## STEP 12 — BUILD CONTACT PAGES

**Files:**
```
src/app/contact/page.tsx           (hub — 4 inquiry type cards)
src/app/contact/engage/page.tsx    (ENGAGE inquiry form)
src/app/contact/government/page.tsx
src/app/contact/partnership/page.tsx
src/app/contact/investor/page.tsx  (same form as ContactIR)
```

**Hub page (/contact):**
4 cards, each linking to its sub-route.
Cards: title, description, icon, arrow link.
No form on the hub page itself.

**Each sub-route form:**
Inquiry-specific header + context paragraph.
Form fields tailored to inquiry type (see sitemap.md).
On submit: POST to /api/contact with type field.
Inline confirmation on success.

**API route:**
**File:** `src/app/api/contact/route.ts`

```ts
// Route to the correct email based on type:
// engage       → engage@uraanai.com
// government   → procurement@uraanai.com
// partnership  → partnerships@uraanai.com
// investor     → ir@uraanai.com

// Use Resend for email delivery:
// npm install resend
// Store RESEND_API_KEY in .env.local

// Always return:
// 200: { success: true }
// 400: { error: 'Validation failed', fields: [...] }
// 500: { error: 'Server error' }
```

Create `.env.local.example`:
```
RESEND_API_KEY=your_resend_api_key_here
CONTACT_EMAIL_ENGAGE=engage@uraanai.com
CONTACT_EMAIL_GOVT=procurement@uraanai.com
CONTACT_EMAIL_PARTNER=partnerships@uraanai.com
CONTACT_EMAIL_INVESTOR=ir@uraanai.com
```

---

## STEP 13 — BUILD REMAINING PAGES

### /products (portfolio index)
**File:** `src/app/products/page.tsx`
Per sitemap.md: ENGAGE featured block + Hardware card + philosophy.
No Coming Soon content. Both products fully described.

### /about
**File:** `src/app/about/page.tsx`
Per sitemap.md §about. No team names or photos.
Team section describes collective capabilities only.

### /capabilities
**File:** `src/app/capabilities/page.tsx`
Per sitemap.md §capabilities.
Vertical integration visual: build as SVG stack diagram
(same pattern as hardware-spec WhatWereBuilding stack diagram).

### /verticals
**File:** `src/app/verticals/page.tsx`
Per sitemap.md §verticals — full expanded sector list.
Use tab/filter navigation between 5 sector categories.
Defense & Security featured as primary.

### /technology
**File:** `src/app/technology/page.tsx`
Per sitemap.md §technology.
Standards table (same component as engage Standards).
No frontend/backend/framework names on this page.

### /careers
**File:** `src/app/careers/page.tsx`
Per sitemap.md §careers. Simple page.
No job board. Email link: careers@uraanai.com.

---

## STEP 14 — QUALITY CHECKLIST

Run through this checklist before considering the build complete.
Fix every item before reporting done.

### Navigation
- [ ] Nav links match sitemap.md exactly (all 7 links + Contact)
- [ ] Active route highlighted correctly on every page
- [ ] Transparent → frosted transition at exactly 80px scroll
- [ ] Mobile overlay opens and closes correctly
- [ ] Logo SVG loads correctly in both light and dark nav states

### Animations
- [ ] Every section has scroll-triggered entrance animation
- [ ] Hero animations play on page load (not scroll-triggered)
- [ ] CountUp numbers animate correctly on scroll entry
- [ ] Stagger timing feels natural — not too fast, not too slow
- [ ] useReducedMotion is respected — test in browser
- [ ] No layout shift during animation (will-change set correctly)
- [ ] Page transition works between all routes

### Links & Routing
- [ ] Every internal link uses Next.js <Link> component
- [ ] No external links on any page (zero — this is a hard rule)
- [ ] Contact CTAs route to correct sub-routes:
      - ENGAGE page → /contact/engage
      - Hardware page → /contact/engage
      - Investors page → /contact/investor
      - All other pages → /contact
- [ ] /contact hub links to all 4 sub-routes correctly
- [ ] No 404 errors on any route

### Content Rules
- [ ] No team member names anywhere on the site
- [ ] No founder attribution anywhere
- [ ] No external product app URL anywhere
- [ ] No documentation links anywhere
- [ ] No "Coming Soon" content anywhere
- [ ] No specific feature metric counts in hero positions
- [ ] Investors page: robots noindex confirmed in metadata
- [ ] Investors page: prohibited words absent
      ("raise", "fundraising", "round", "Series", "valuation")
- [ ] Hardware page: integration policy statement present
      exactly as written in sitemap.md

### Brand
- [ ] Arctic White `#C8D8E8` used only as accent — never as fill
- [ ] Space Grotesk used for all headings (never Inter for headings)
- [ ] Inter used for all body text (never Space Grotesk for body)
- [ ] JetBrains Mono used for all data/coordinate/code values
- [ ] Slate Navy `#0F1623` used as primary text on light pages
- [ ] Tactical Linen `#F0F2F0` is the page background (not white)
- [ ] Signal Green `#00E87F` used only for status/operational — never decorative
- [ ] No gradients on UI elements (gradients only in hero overlays)
- [ ] No glassmorphism anywhere
- [ ] All border-radius values use CSS variable tokens

### Performance
- [ ] All images use Next.js <Image> component
- [ ] Above-fold images have priority prop
- [ ] LazyMotion with domAnimation (not full framer-motion bundle)
- [ ] No animation of width, height, or margin — transforms only
- [ ] Google Fonts loaded with display=swap

### Contact API
- [ ] /api/contact route handles all 4 inquiry types
- [ ] Form validation runs client-side before submit
- [ ] Success state shows inline — no redirect
- [ ] .env.local.example committed (not .env.local itself)

### Mobile
- [ ] All pages tested at 375px, 768px, 1280px, 1536px
- [ ] No horizontal scroll on any viewport
- [ ] All text readable without zooming
- [ ] Touch targets minimum 44×44px
- [ ] Horizontal scroll cards (user roles, verticals) swipe correctly

---

## STEP 15 — FINAL STEPS

1. Run `npm run build` — fix all TypeScript errors and
   build warnings before reporting complete.

2. Run `npm run lint` — fix all ESLint errors.

3. Create a README.md at the project root:
```md
# Uraan AI Website

Company website for Uraan AI — uraanai.com

## Setup
\`\`\`bash
npm install
cp .env.local.example .env.local
# Fill in environment variables
npm run dev
\`\`\`

## Specs
All page and design specifications are in /specs/.
Read specs before making any changes.

## Brand
Brand assets and guidelines are in /brand/.

## Content Updates
- Research areas: src/data/research-areas.ts
- Research examples: src/data/research-examples.ts
- Hardware categories: src/data/hardware-categories.ts
- Publications: src/data/publications.ts
- Company stats: src/lib/constants.ts (marked with TODO)
```

4. Report build complete with:
   - List of all pages built
   - Any content marked TODO that needs Awais confirmation
   - Any design decisions made where spec was ambiguous
   - Any dependencies added beyond what was specified

---

## ABSOLUTE RULES — NEVER VIOLATE

These apply to every file, every component, every line of code:

1. No external links of any kind on any page
2. No team member names, photos, or founder attribution
3. No "Coming Soon" content on any page
4. No specific feature count metrics in hero/primary positions
5. Investors page must have robots: noindex in metadata
6. All CTAs route to /contact or /contact/[type] — nowhere else
7. No frontend framework names on the /technology page
8. Contact API keys must never be hardcoded — env vars only
9. Hardware integration policy must appear exactly as written
10. Research described at capability level only — no IP details

## ── END OF CLAUDE CODE PROMPT ────────────────────────────────

---

## Branch Instructions

Run this on a new branch:
```bash
git checkout -b feat/website-build
git push -u origin feat/website-build
```

When Claude Code completes the build:
```bash
git add .
git commit -m "feat: initial website build — all pages"
git push
```

Then open a PR from `feat/website-build` → `main` for review.
Do not merge directly — review on the branch first.

If spec changes are needed after reviewing the build:
1. Switch back to main: `git checkout main`
2. Update the relevant spec file here with me
3. Switch back to build branch: `git checkout feat/website-build`
4. Give Claude Code a targeted update prompt for the changed section only

---

*Uraan AI Claude Code Build Prompt v1.0 — specs/claude-code-prompt.md*