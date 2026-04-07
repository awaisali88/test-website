# Uraan AI — Design Specification
**Version 1.0 — April 2026**
*specs/design-spec.md*

---

## 01 — Design Philosophy

### Direction
**Institutional Modernism.** The website should feel like it was built by
a company that has been operating for a decade — not a startup trying to
look serious. Heavy, confident typography. Deliberate negative space.
Animations that reveal rather than decorate.

The closest visual references are:
- **Anduril.com** — dark confidence, full-bleed sections, cinematic
- **Palantir.com** — typographic authority, restraint, institutional weight
- **Linear.app** — scroll-driven reveals, precision motion, modern product feel

Uraan AI sits between all three: Anduril's weight, Palantir's restraint,
Linear's motion quality.

### The One Rule
Every design decision must pass this test:
> "Would a Pakistani Air Force procurement officer or a Singapore defense
> ministry evaluator trust this company after seeing this page?"

If the answer is yes — build it. If not — remove it.

---

## 02 — Visual Language

### Overall Aesthetic
- **Light mode marketing site** — Tactical Linen base, White surfaces
- **High contrast text** — Slate Navy `#0F1623` on Linen
- **Sparse use of accent** — Arctic White `#C8D8E8` appears only on
  interactive elements and key highlights. Never decorative.
- **No gradients** on UI elements. Gradients only in hero backgrounds
  and section dividers — subtle, dark-to-transparent.
- **No rounded hero sections** — full bleed, edge to edge.
  Border radius only on cards and interactive components.
- **Grid lines as design elements** — subtle `1px` rule lines used as
  section dividers and layout anchors, not decorative boxes.

### Texture & Depth
- Hero sections may use a **very subtle noise texture overlay** at 3–5%
  opacity to add depth without appearing designed
- Section backgrounds alternate between `#F0F2F0` (Linen) and `#FFFFFF`
  (White) — never more than two levels deep
- **No glassmorphism.** No frosted blur effects on the marketing site.
- Cards use `box-shadow: 0 1px 4px rgba(15,22,35,0.06)` — barely there.
  Shadow increases on hover only.

### Imagery Treatment
- All photography: desaturated 15–20%, slight cool colour shift
- Hero backgrounds: dark overlay at 40–60% opacity over imagery
  or abstract aerial/satellite photography
- No stock photo people. No generic cityscapes.
- Product screenshots (ENGAGE UI): shown in device mockups with
  dark chrome frame, slight perspective tilt (8–12deg), drop shadow

---

## 03 — Typography in Practice

### Hierarchy on the Page
```
LABEL (11px Inter 500 uppercase 0.12em)    ← category identifier
Display / H1 (Space Grotesk 800)           ← the statement
Body Large (18px Inter 400 1.75 lh)        ← the explanation
```

This three-level pattern — label, headline, body — repeats on every
major section. The label is always muted (`#8A9494`). The headline is
always full Slate Navy (`#0F1623`). The body is secondary (`#5A6464`).

### Headline Behaviour
- Headlines do NOT animate letter by letter (avoid cliché)
- Headlines enter as a **single block** — sliding up 24px + fade in
- Letter-spacing on display headlines: `-0.03em` — tight, confident
- Never center-align headlines except in full-width hero or CTA blocks

### Number/Stat Treatment
- Large stats (e.g. "480 Features") use Space Grotesk 800 at 64–80px
- The number animates **count-up** on scroll entry (0 → final value,
  800ms duration, ease-out)
- Unit label below in Inter 400 14px muted

---

## 04 — Layout System

### Section Anatomy
Every section follows this structure:
```
[Section container — full width]
  [Content wrapper — max 1280px, centered, 80px horizontal margin]
    [Section label — optional]
    [Section headline]
    [Section body / subgrid]
  [/Content wrapper]
[/Section container]
```

### Vertical Rhythm
- Section padding: `120px` top and bottom on desktop, `72px` on mobile
- Between headline and body: `24px`
- Between body and content grid: `48px`
- Between cards in a grid: `24px`

### Section Types Used on This Site

**A — Full Bleed Hero**
```
Full viewport height (100vh minimum)
Background: image or dark gradient
Content: centered or left-aligned, bottom third of viewport
No max-width constraint on background
Content wrapper: max 1280px
```

**B — Split Section (50/50)**
```
Left: text content (label + headline + body + CTA)
Right: visual (image, mockup, diagram, stat block)
Alternates L/R on successive sections
Gap: 80px between columns
```

**C — Feature Grid**
```
Label + headline above
Grid: 3 columns desktop, 2 tablet, 1 mobile
Each cell: icon + label + 1-line description
No card chrome — just icon, title, body stacked
```

**D — Stat Bar**
```
Full-width dark band (Slate Navy #0F1623)
4 stats side by side
White text on dark background
This is the ONE dark section on the marketing site
```

**E — Card Grid**
```
2 or 3 column grid of raised white cards
Each card: category label + headline + body + optional CTA link
Cards have hover lift: translateY(-4px) + shadow increase
```

**F — Full-Width CTA Block**
```
Linen background, centered
Large headline (H2)
Short body line
Single primary button
Optional secondary text link
```

---

## 05 — Animation System

### Library
**Framer Motion** — used for all scroll-driven and entrance animations.

```bash
npm install framer-motion
```

### Core Principle
Animations reveal content — they do not perform. Every animation should
feel like the content is being uncovered, not like the page is showing off.

**Rule:** If removing the animation makes the content harder to understand,
the animation is purposeful. If removing it makes no difference to clarity,
remove it.

### Animation Tokens
```ts
// /lib/animation.ts — import these everywhere

export const EASING = {
  smooth: [0.25, 0.1, 0.25, 1],
  out:    [0.0, 0, 0.2, 1],
  sharp:  [0.4, 0, 0.6, 1],
}

export const DURATION = {
  fast:   0.2,
  normal: 0.4,
  slow:   0.7,
  xslow:  1.0,
}

// Standard entrance variant — use on almost everything
export const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASING.out }
  }
}

// Stagger children — wrap a list or grid
export const staggerContainer = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.08, delayChildren: 0.1 }
  }
}

// Fade only — for backgrounds, images
export const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8, ease: EASING.smooth } }
}

// Slide in from left
export const slideRight = {
  hidden: { opacity: 0, x: -32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASING.out }
  }
}

// Slide in from right
export const slideLeft = {
  hidden: { opacity: 0, x: 32 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.6, ease: EASING.out }
  }
}

// Scale up — for stat numbers and feature icons
export const scaleUp = {
  hidden: { opacity: 0, scale: 0.92 },
  visible: {
    opacity: 1,
    scale: 1,
    transition: { duration: 0.5, ease: EASING.out }
  }
}
```

### Scroll Trigger Wrapper
Create a reusable component for all scroll-triggered reveals:

```tsx
// /components/ui/ScrollReveal.tsx

'use client'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'

interface ScrollRevealProps {
  children: React.ReactNode
  variant?: 'fadeUp' | 'fadeIn' | 'slideRight' | 'slideLeft' | 'scaleUp'
  delay?: number
  className?: string
}

export function ScrollReveal({
  children,
  variant = 'fadeUp',
  delay = 0,
  className
}: ScrollRevealProps) {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-80px' })

  // Import variants from /lib/animation.ts
  const variants = { fadeUp, fadeIn, slideRight, slideLeft, scaleUp }

  return (
    <motion.div
      ref={ref}
      initial="hidden"
      animate={isInView ? 'visible' : 'hidden'}
      variants={variants[variant]}
      transition={{ delay }}
      className={className}
    >
      {children}
    </motion.div>
  )
}
```

**Usage — wrap any element:**
```tsx
<ScrollReveal variant="fadeUp" delay={0.1}>
  <h2>Command the Uncharted.</h2>
</ScrollReveal>
```

---

## 06 — Scroll Animation Patterns by Section

### Hero Section
```
Timeline (on page load, no scroll required):

0ms    → Background image fades in (fadeIn, 1.0s)
200ms  → Category label slides up (fadeUp, 0.5s)
350ms  → Main headline slides up (fadeUp, 0.7s)
550ms  → Body text fades up (fadeUp, 0.5s)
750ms  → CTA button fades up + subtle scale (scaleUp, 0.4s)
900ms  → Scroll indicator pulses in (fadeIn, 0.3s)
```

### Section Labels + Headlines
```
On scroll entry (useInView, margin: -80px):

Label:    fadeUp, 0.4s, delay 0s
Headline: fadeUp, 0.6s, delay 0.1s
Body:     fadeUp, 0.5s, delay 0.2s
```

### Feature / Capability Grid (Section Type C)
```
Grid container: staggerContainer
Each grid item: fadeUp, 0.5s, stagger 0.08s between items
Icon: scaleUp before text animates
```

### Stats Bar (Section Type D)
```
Each stat:
  Number: count-up animation from 0 → value (800ms, ease-out)
          starts when section enters viewport
  Label:  fadeUp after number reaches final value (delay 0.3s)
Stagger between stats: 0.12s
```

### Split Sections (Section Type B)
```
Text side:  slideRight (from left), 0.6s
Visual side: slideLeft (from right), 0.6s, delay 0.15s
Both trigger simultaneously when section enters view
```

### Card Grids (Section Type E)
```
Cards: staggerContainer on grid parent
Each card: fadeUp, 0.5s, stagger 0.1s
Card hover:
  translateY: -4px
  box-shadow: increase to --shadow-md
  transition: 200ms ease
```

### Scroll-Driven Parallax (Hero only)
```tsx
// In hero section only — background moves slower than scroll
const { scrollY } = useScroll()
const bgY = useTransform(scrollY, [0, 500], [0, 150])

// Apply to background image wrapper:
// style={{ y: bgY }}
```

### Horizontal Scroll Section (Optional — Verticals page)
```
A horizontally scrolling strip of vertical cards — driven by
vertical scroll progress converted to horizontal translate:

const { scrollYProgress } = useScroll({ target: containerRef })
const x = useTransform(scrollYProgress, [0, 1], ['0%', '-60%'])
```

### Line / Rule Reveal Animation
```
Decorative horizontal rule lines animate width from 0 → 100%:

initial: { scaleX: 0, transformOrigin: 'left' }
animate: { scaleX: 1, transition: { duration: 0.8, ease: EASING.out } }
```

---

## 07 — Navigation Design

### Behaviour
- **Default:** Transparent background, white logo + links (on hero)
- **On scroll past 80px:** Background transitions to
  `rgba(240, 242, 240, 0.92)` with `backdrop-filter: blur(12px)`
  and border-bottom `1px solid rgba(216,220,216,0.6)`
- **Transition:** `background 250ms ease, border-color 250ms ease`
- **Active link:** Arctic White underline `2px solid #C8D8E8` below active item
- **Hover:** Color shifts to `#0F1623` from `#5A6464`, `150ms ease`

### Logo Animation
- On page load: Eagle SVG fades in (0.4s) — no rotation or transform
- On hover: subtle opacity pulse from 100% → 85% → 100% (300ms)

### Mobile Nav
- Hamburger → full-screen overlay, `background: #0F1623` (Slate Navy)
- Links in white, stagger animate in from right (50ms between each)
- Close button top right
- Overlay animates: `opacity 0→1` + `clipPath` from top (`0%→100%`)

---

## 08 — Interactive Component Patterns

### Buttons
```
Primary:
  bg: #0F1623  text: #F0F2F0
  hover: translateY(-1px) + shadow increase (150ms)
  active: translateY(0px) scale(0.98) (80ms)

Secondary / Ghost:
  bg: transparent  border: 1px solid #D8DCD8
  hover: border-color → #0F1623 (150ms)
  No transform on hover
```

### Cards
```
Default: shadow-light-sm
Hover:   shadow-light-md + translateY(-4px)
Transition: 200ms cubic-bezier(0.25, 0.1, 0.25, 1)
Cursor: pointer only if card is clickable
```

### Inquiry Type Selector (Contact page)
```
Tab-style selector — not a dropdown
Each type: pill button
Selected: bg #0F1623  text white
Unselected: bg transparent  border 1px #D8DCD8  text muted
Switch animation: background slides between pills (layout animation)
Form below transitions with crossfade when type changes
```

### Count-Up Numbers
```tsx
// /components/ui/CountUp.tsx
// Animates from 0 to final value on scroll entry
// Uses useInView to trigger
// Duration: 800ms, easing: ease-out
// Format: accepts suffix ('+', 'k', '%')
```

---

## 09 — Page Transition

Between pages (Next.js App Router):
```tsx
// Wrap page content in:
<motion.div
  initial={{ opacity: 0, y: 8 }}
  animate={{ opacity: 1, y: 0 }}
  exit={{ opacity: 0, y: -8 }}
  transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
>
  {children}
</motion.div>
```

Simple opacity + 8px vertical shift. Nothing dramatic. The page content
should feel like it slides cleanly into place, not like it explodes in.

---

## 10 — Accessibility

### Reduced Motion
Every animation component must respect `prefers-reduced-motion`:

```tsx
import { useReducedMotion } from 'framer-motion'

const shouldReduce = useReducedMotion()

// If true — skip all transforms, keep only opacity transitions
// Opacity at 200ms is the only animation allowed in reduced mode
```

### Focus States
- All interactive elements: `outline: 2px solid #C8D8E8` at `2px offset`
- Never remove focus outlines
- Tab order follows visual reading order

### Contrast
- All body text meets WCAG AA (4.5:1 minimum)
- All large text meets WCAG AA (3:1 minimum)
- Arctic White `#C8D8E8` on Slate Navy `#0F1623` passes AA large text
- For body text on light: use `#0F1623` only — never muted colors

---

## 11 — Component File Structure

```
src/
├── components/
│   ├── ui/
│   │   ├── ScrollReveal.tsx       ← scroll trigger wrapper
│   │   ├── CountUp.tsx            ← animated number
│   │   ├── Button.tsx             ← primary + secondary variants
│   │   ├── Badge.tsx              ← status + category badges
│   │   ├── Card.tsx               ← base card component
│   │   └── SectionLabel.tsx       ← uppercase category label
│   ├── layout/
│   │   ├── Nav.tsx                ← sticky nav with scroll behaviour
│   │   ├── Footer.tsx             ← 4-column footer
│   │   └── PageTransition.tsx     ← page entry/exit wrapper
│   └── sections/                  ← one file per page section
│       ├── Hero.tsx
│       ├── StatBar.tsx
│       ├── FeatureGrid.tsx
│       ├── SplitSection.tsx
│       └── CTABlock.tsx
├── lib/
│   └── animation.ts               ← all Framer Motion variants + tokens
└── styles/
    └── brand-tokens.css           ← from /brand/
```

---

## 12 — Performance Rules

- All scroll animations use `will-change: transform, opacity` only
- Never animate `width`, `height`, or `margin` — only `transform` and `opacity`
- Images: Next.js `<Image>` component with `priority` on above-fold images
- Fonts: `display=swap` on all Google Fonts imports
- Framer Motion: use `LazyMotion` with `domAnimation` features only
  (avoids importing the full 34kb Framer Motion bundle)

```tsx
// In root layout:
import { LazyMotion, domAnimation } from 'framer-motion'

export default function RootLayout({ children }) {
  return (
    <LazyMotion features={domAnimation}>
      {children}
    </LazyMotion>
  )
}
```

---

*Uraan AI Design Specification v1.0 — specs/design-spec.md*
*Next: specs/homepage-spec.md*