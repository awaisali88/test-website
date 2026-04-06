# Uraan AI — Brand Guidelines
**Version 1.0 — April 2026**
*Command the Uncharted.*

---

## 01 — Brand Foundation

### Company Name
**Uraan AI** — always written as two words, capital U, capital A, capital I. Never "UraanAI", "uraan ai", or "Uraan A.I."

**Uraan** (اُڑان) — Urdu for "flight" and "to soar." The name carries both the literal (UAV division) and the aspirational (the company's ambition as a systems company).

### Tagline
> *Command the Uncharted.*

The tagline is always italicised when set in running text. In display/hero contexts, it is set without italics at full display weight. Never reword, shorten, or paraphrase the tagline in any official material.

### Brand Positioning
Uraan AI is a **systems company** — not a drone company, not a software company. Every brand decision must reinforce this: full-stack, vertically integrated, sovereign. The aesthetic language must feel like it belongs alongside Palantir, Anduril, and Elbit — not alongside consumer tech startups.

### Tone
- **Authoritative, not arrogant.** We speak with operational precision.
- **Technical, not jargon-heavy.** Clarity earns trust. Obfuscation loses it.
- **Direct, not cold.** We build for people operating in extreme conditions.
- **Ambitious, not boastful.** Let the capability speak first.

---

## 02 — Color System

### Philosophy
The Uraan AI palette uses **restraint as a differentiator**. In a sector where everyone reaches for electric blue and neon green, we use a near-monochrome system anchored in deep navy and warm linen — with Arctic White as an accent that commands attention precisely because it does not shout.

This is a **dual-mode brand**: the product (ENGAGE) lives in dark mode; the company website (uraanai.com) lives in light mode. They are designed as separate entities that share the same color DNA.

---

### Core Palette

#### Accent — Arctic White
| Token | Hex | Usage |
|---|---|---|
| `--color-accent` | `#C8D8E8` | Primary accent: buttons, links, highlights, active states |
| `--color-accent-hover` | `#D8E6F2` | Hover state — 8% lighter |
| `--color-accent-pressed` | `#B0C4D8` | Pressed/active state — 8% darker |
| `--color-accent-subtle` | `rgba(200,216,232,0.12)` | Subtle tint fills, hover overlays |
| `--color-accent-border` | `rgba(200,216,232,0.25)` | Accent-tinted borders |

**Arctic White is used sparingly.** It appears on CTAs, active navigation items, selected states, and inline links. It is never used as a fill color for large surfaces.

---

#### Dark Mode Surfaces (ENGAGE Product)

| Token | Hex | Usage |
|---|---|---|
| `--dark-bg` | `#0F1623` | Primary background — all pages |
| `--dark-surface-1` | `#141D2E` | Cards, panels, elevated surfaces |
| `--dark-surface-2` | `#1A2540` | Nested panels, dropdowns, modals |
| `--dark-surface-3` | `#202D4D` | Hover states on surface-1 elements |
| `--dark-border` | `#2A3A5C` | Default borders, dividers |
| `--dark-border-subtle` | `rgba(42,58,92,0.6)` | Subtle dividers, ghost borders |

#### Dark Mode Text

| Token | Hex | Usage |
|---|---|---|
| `--dark-text-primary` | `#E8EDF5` | Primary text — headings, body |
| `--dark-text-secondary` | `#9AAAC8` | Secondary text — labels, captions |
| `--dark-text-muted` | `#6B7FA3` | Muted text — placeholder, disabled |
| `--dark-text-accent` | `#C8D8E8` | Accent text — links, highlighted values |

---

#### Light Mode Surfaces (uraanai.com)

| Token | Hex | Usage |
|---|---|---|
| `--light-bg` | `#F0F2F0` | Primary background — all pages |
| `--light-surface-1` | `#FFFFFF` | Cards, sections, elevated surfaces |
| `--light-surface-2` | `#F4F6F4` | Subtle fills, alternating rows |
| `--light-border` | `#D8DCD8` | Default borders, dividers |
| `--light-border-subtle` | `rgba(216,220,216,0.6)` | Ghost borders |

#### Light Mode Text

| Token | Hex | Usage |
|---|---|---|
| `--light-text-primary` | `#0F1623` | Primary text — headings, body |
| `--light-text-secondary` | `#5A6464` | Secondary text — meta, labels |
| `--light-text-muted` | `#8A9494` | Muted text — placeholder, disabled |
| `--light-text-accent` | `#3A5A7A` | Accent text — links (darkened for WCAG AA) |

---

#### Operational / Status Colors

These colors are used **only for status and data communication** — never for decorative purposes.

| Token | Hex | Name | Usage |
|---|---|---|---|
| `--color-success` | `#00E87F` | Signal Green | System online, mission go, success state |
| `--color-warning` | `#E8A020` | Command Amber | Warning, degraded mode, caution |
| `--color-danger` | `#E84040` | Alert Red | Critical alert, system failure, threat |
| `--color-info` | `#4A9FD4` | Intel Blue | Informational, neutral data, ISR overlay |

**Signal Green (`#00E87F`) is the secondary brand color for ENGAGE product UI.** It appears on status badges, readiness indicators, and success confirmations. It is not used on the uraanai.com marketing site except in product screenshots.

---

### Color Relationships

```
uraanai.com (marketing)
├── Background:  Tactical Linen  #F0F2F0
├── Surface:     White           #FFFFFF
├── Primary text: Slate Navy     #0F1623
├── Accent text: Ink Blue        #3A5A7A
└── CTA buttons: Slate Navy      #0F1623  (bg) + White (text)

ENGAGE (product)
├── Background:  Slate Navy      #0F1623
├── Surface:     Deep Panel      #141D2E
├── Primary text: Frost White    #E8EDF5
├── Accent:      Arctic White    #C8D8E8
└── CTA buttons: Arctic White    #C8D8E8  (bg) + Slate Navy (text)
```

---

### Inaccessible Combinations — Never Use

- Arctic White `#C8D8E8` on Tactical Linen `#F0F2F0` — insufficient contrast
- `--dark-text-muted` on `--dark-bg` for anything below 14px
- Signal Green on white backgrounds for body text
- Command Amber on light backgrounds for small text

---

## 03 — Typography

### Typeface Stack

| Role | Typeface | Weight | Source |
|---|---|---|---|
| **Display** | Space Grotesk | 800 | Google Fonts |
| **Heading** | Space Grotesk | 700 | Google Fonts |
| **Subheading** | Space Grotesk | 500 | Google Fonts |
| **Body** | Inter | 400 | Google Fonts |
| **Body Strong** | Inter | 500 | Google Fonts |
| **Caption / Label** | Inter | 400 | Google Fonts |
| **Data / Code / Coordinates** | JetBrains Mono | 400 | Google Fonts |

**Google Fonts import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;700;800&family=Inter:wght@400;500&family=JetBrains+Mono:wght@400&display=swap');
```

---

### Type Scale — Marketing Site (uraanai.com)

| Style | Size | Line Height | Letter Spacing | Weight | Font |
|---|---|---|---|---|---|
| **Display** | 72px | 1.05 | -0.03em | 800 | Space Grotesk |
| **H1** | 56px | 1.1 | -0.025em | 800 | Space Grotesk |
| **H2** | 40px | 1.15 | -0.02em | 700 | Space Grotesk |
| **H3** | 28px | 1.25 | -0.015em | 700 | Space Grotesk |
| **H4** | 20px | 1.3 | -0.01em | 500 | Space Grotesk |
| **H5** | 16px | 1.4 | 0 | 500 | Space Grotesk |
| **Body Large** | 18px | 1.75 | 0 | 400 | Inter |
| **Body** | 16px | 1.7 | 0 | 400 | Inter |
| **Body Small** | 14px | 1.6 | 0 | 400 | Inter |
| **Caption** | 12px | 1.4 | 0.01em | 400 | Inter |
| **Label** | 11px | 1 | 0.12em | 500 | Inter (UPPERCASE) |
| **Mono** | 14px | 1.5 | 0 | 400 | JetBrains Mono |

---

### Type Scale — Product UI (ENGAGE)

| Style | Size | Line Height | Weight | Font |
|---|---|---|---|---|
| **Panel Heading** | 13px | 1.3 | 700 | Space Grotesk |
| **UI Label** | 11px | 1 | 500 | Inter (UPPERCASE, 0.1em spacing) |
| **Body** | 13px | 1.6 | 400 | Inter |
| **Data Value** | 13px | 1.4 | 500 | JetBrains Mono |
| **Coordinate** | 12px | 1 | 400 | JetBrains Mono |
| **Status Label** | 10px | 1 | 500 | Inter (UPPERCASE, 0.14em spacing) |

---

### Typography Rules

1. **Never use Space Grotesk below 14px.** At small sizes, use Inter instead.
2. **Headings are never centered on the marketing site** unless in a full-width hero section.
3. **Labels and category tags are always uppercase** with 0.10–0.14em letter-spacing.
4. **Numbers in the product UI use JetBrains Mono** — coordinates, signal strength, altitude, bearing, timestamps.
5. **Line length (measure) for body text:** 65–75 characters maximum. Never full-width paragraphs.
6. **No italic text** in the product UI. Italics are reserved for the tagline and editorial contexts on the marketing site only.

---

## 04 — Logo System

### Primary Mark — Eagle Monogram
- **File:** `eagle-monogram-white.svg` (dark backgrounds) / `eagle-monogram-dark.svg` (light backgrounds)
- **Usage:** Website hero, large-format print, presentations, social media profile images
- **Minimum size:** 48px height on screen / 15mm on print
- **Clear space:** Equal to the height of the "U" letterform on all sides

### Secondary Mark — UA Monogram
- **File:** `ua-monogram-white.svg` (dark) / `ua-monogram-dark.svg` (light)
- **Usage:** Favicon, app icon, embossed hardware, small-format badges
- **Minimum size:** 20px height (favicon: 16px acceptable)
- **Clear space:** 1× the monogram width on all sides

### Wordmark
- **"Uraan AI"** set in Space Grotesk 800
- **Letter-spacing:** 0.05em
- **Color:** `#E8EDF5` on dark / `#0F1623` on light
- **Never set the wordmark in any accent or status color**

### Logo + Wordmark Lockup
- Eagle monogram left, wordmark right, separated by 1× monogram height
- Monogram and wordmark always vertically centred
- Never stack the eagle above the wordmark (horizontal lockup only)

---

## 05 — Spacing & Grid

### Base Unit
**4px** — all spacing is a multiple of 4.

### Spacing Scale
| Token | Value | Usage |
|---|---|---|
| `--space-1` | 4px | Inline gap between icon and label |
| `--space-2` | 8px | Internal component padding |
| `--space-3` | 12px | Compact component padding |
| `--space-4` | 16px | Standard component padding |
| `--space-5` | 20px | Relaxed component padding |
| `--space-6` | 24px | Section sub-element spacing |
| `--space-8` | 32px | Between components |
| `--space-10` | 40px | Section internal padding |
| `--space-12` | 48px | Section spacing (mobile) |
| `--space-16` | 64px | Section spacing (desktop) |
| `--space-20` | 80px | Major section breaks |
| `--space-24` | 96px | Hero / large section spacing |
| `--space-32` | 128px | Maximum section spacing |

### Grid — Marketing Site
- **Columns:** 12
- **Gutter:** 24px (mobile: 16px)
- **Margin:** 80px (desktop) / 24px (mobile)
- **Max content width:** 1280px
- **Max text column width:** 720px

### Grid — Product UI
- **Layout:** CSS Grid / Flexbox — no fixed column grid
- **Panel widths:** 280px (collapsed) / 360px (expanded) / 480px (wide)
- **Minimum panel gutter:** 1px (border)

### Border Radius
| Token | Value | Usage |
|---|---|---|
| `--radius-sm` | 4px | Badges, tags, small inputs |
| `--radius-md` | 8px | Buttons, cards, inputs |
| `--radius-lg` | 12px | Large cards, modals |
| `--radius-xl` | 16px | Section containers |
| `--radius-full` | 9999px | Pills, avatars |

---

## 06 — Component Patterns

### Buttons

**Primary (dark mode):**
- Background: `#C8D8E8` (Arctic White)
- Text: `#0F1623` (Slate Navy)
- Hover background: `#D8E6F2`
- Border radius: 8px
- Padding: 10px 20px
- Font: Inter 500, 14px

**Primary (light mode):**
- Background: `#0F1623` (Slate Navy)
- Text: `#F0F2F0`
- Hover background: `#141D2E`

**Secondary:**
- Background: transparent
- Border: 1px solid `--color-accent-border`
- Text: `--color-accent`

**Ghost (product UI):**
- Background: `rgba(200,216,232,0.08)`
- Hover: `rgba(200,216,232,0.14)`
- Text: `--dark-text-secondary`

### Cards (Dark Mode)
```
background: #141D2E
border: 1px solid #2A3A5C
border-radius: 12px
padding: 20px 24px
```

### Cards (Light Mode)
```
background: #FFFFFF
border: 1px solid #D8DCD8
border-radius: 12px
padding: 20px 24px
box-shadow: 0 1px 4px rgba(15,22,35,0.06)
```

### Status Badges
- Always uppercase, 10px Inter 500, 0.14em letter-spacing
- Signal Green: `rgba(0,232,127,0.12)` bg + `#00E87F` text
- Command Amber: `rgba(232,160,32,0.12)` bg + `#E8A020` text
- Alert Red: `rgba(232,64,64,0.12)` bg + `#E84040` text
- Arctic White (neutral): `rgba(200,216,232,0.12)` bg + `#C8D8E8` text

---

## 07 — Iconography

- **Style:** Outlined, 1.5px stroke, rounded line caps and joins
- **Grid:** 24×24px
- **Padding:** 2px inset on 24px grid
- **Library:** Lucide Icons (primary) — consistent with the stroke weight
- **Custom icons:** Use only when Lucide does not cover the concept
- **Color:** Always inherit from parent text color. Never hardcode icon color.

---

## 08 — Photography & Imagery

### Marketing Site
- Preferred: Real operational photography (UAVs in flight, command centers, operators at workstations)
- Secondary: Abstract aerial/satellite imagery that evokes surveillance and scale
- Avoid: Stock-photo soldiers, generic cityscapes, any imagery that resembles iStock
- **Color treatment:** Desaturate by 15–25%, push towards cooler tones to harmonise with Tactical Linen

### Product UI
- No decorative photography in the UI
- Maps and satellite imagery are functional, not decorative
- Thumbnails / mission imagery rendered at 60% opacity when in non-active state

### AI / Generated Imagery
- Acceptable for hero backgrounds, abstract tech texture
- Must be desaturated and overlaid with brand colors before use
- Never use AI faces or identifiable people without proper clearance

---

## 09 — Motion Principles

### Easing
```css
--ease-default:   cubic-bezier(0.25, 0.1, 0.25, 1);
--ease-out:       cubic-bezier(0.0, 0, 0.2, 1);
--ease-in:        cubic-bezier(0.4, 0, 1, 1);
--ease-sharp:     cubic-bezier(0.4, 0, 0.6, 1);
```

### Duration
| Token | Value | Usage |
|---|---|---|
| `--duration-instant` | 80ms | Hover state color changes |
| `--duration-fast` | 150ms | Toggle, badge state change |
| `--duration-normal` | 250ms | Panel open/close, modal |
| `--duration-slow` | 400ms | Page transitions, hero entrance |

### Principles
1. **Purposeful** — every animation must serve the user, not decorate
2. **Fast** — UI response under 150ms feels instant; over 400ms feels slow
3. **No looping animations** in the product UI (except explicit loading states)
4. **Reduce motion** — always respect `prefers-reduced-motion`

---

## 10 — Voice & Copy Standards

### Headlines
- Sentence case only — never Title Case for running headings
- Display/hero headlines may be ALL CAPS only in the product UI context
- Maximum 8 words for a hero headline
- No punctuation at end of headlines (exception: question marks)

### Body Copy
- Active voice always
- No filler phrases: "leverage", "synergy", "cutting-edge", "world-class"
- Acceptable: "real-time", "in-theatre", "mission-critical"
- Numbers under 10 are written out; 10 and above use numerals
- Abbreviations: C4ISR, UAV, ISR, GCS, BMS — always uppercase, no periods

### Technical Labels (Product UI)
- All UI labels: UPPERCASE, no punctuation
- Status values: Title Case (e.g. "Mission Active", "System Ready")
- Error messages: Sentence case, always include a recommended action

---

## Appendix — Quick Reference

### Hex Codes
```
Arctic White    #C8D8E8   (accent)
Slate Navy      #0F1623   (dark bg / light text)
Tactical Linen  #F0F2F0   (light bg)
Deep Panel      #141D2E   (dark surface)
Frost White     #E8EDF5   (dark mode primary text)
Signal Green    #00E87F   (success / operational)
Command Amber   #E8A020   (warning)
Alert Red       #E84040   (critical)
Intel Blue      #4A9FD4   (informational)
```

### Fonts
```
Space Grotesk 800  →  Display, H1
Space Grotesk 700  →  H2, H3
Space Grotesk 500  →  H4, H5, UI panel headings
Inter 400          →  Body, captions, labels
Inter 500          →  Body strong, button text
JetBrains Mono 400 →  Data, coordinates, code
```

### Tagline
```
Command the Uncharted.
```

---
*Uraan AI Brand Guidelines v1.0 — Confidential — © 2026 Uraan AI / Uraan Technologies*
