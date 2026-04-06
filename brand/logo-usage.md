# Uraan AI — Logo Usage Guide
**Version 1.0 — April 2026**

---

## Logo System Overview

Uraan AI uses a two-mark system:

| Mark | File | Role |
|---|---|---|
| **Eagle Monogram** | `eagle-monogram-white.svg` / `eagle-monogram-dark.svg` | Primary — website, presentations, large format |
| **UA Monogram** | `ua-monogram-white.svg` / `ua-monogram-dark.svg` | Secondary — favicon, app icon, hardware emboss |

Both marks were derived from a single design — the UA monogram is the central letterform extracted from the eagle's body. They share the same stroke geometry and must never be used simultaneously in the same context at similar sizes.

---

## 01 — Eagle Monogram

### Description
Three paths forming the eagle: left wing sweep, right wing sweep, and the integrated UA letterform at the center. The eagle reads as both an aggressive heraldic bird and as the letters "U" and "A" merged into an upward-flight trajectory.

### Correct Usage
- Homepage hero (standalone, large)
- Presentation cover slides
- Social media profile images (at sizes ≥ 400px)
- Large-format print (banners, vehicle decals, hardware panels)
- Email signature (at sizes ≥ 40px height)
- Watermarks on documents (at 15% opacity, `#E8EDF5` on dark / `#0F1623` on light)

### Minimum Size
| Context | Minimum |
|---|---|
| Screen | 48px height |
| Print | 15mm height |
| Hardware engraving | 20mm height |

### Clear Space
The minimum clear space on all sides equals the height of the internal "U" letterform — approximately **25% of the total mark height**.

```
Example: Eagle at 100px height → 25px clear space on all sides (minimum)
Example: Eagle at 200px height → 50px clear space on all sides (minimum)
```

### Color Variants

| Variant | When to use | Foreground |
|---|---|---|
| **White** | Dark backgrounds (`#0F1623`, photography, dark panels) | `#FFFFFF` or `#E8EDF5` |
| **Slate Navy** | Light backgrounds (`#F0F2F0`, `#FFFFFF`) | `#0F1623` |
| **Arctic White** | Special accent contexts only (1 color print, emboss) | `#C8D8E8` |

**Never use:**
- The eagle in any status color (Signal Green, Command Amber, Alert Red)
- The eagle in any gradient
- The eagle with a drop shadow, glow, or any filter effect
- The eagle on a background with insufficient contrast (minimum 4.5:1 ratio)

---

## 02 — UA Monogram

### Description
Single path: the U+A integrated letterform extracted from the eagle's center. Reads as a "U" at the base that opens upward into an "A" — the visual language of a launch trajectory or flight path. Thick strokes, no hairlines. Scales cleanly from 512px down to 16px.

### Correct Usage
- **Favicon** (16px, 32px, 64px) — primary use case for this mark
- **App icon** (iOS/Android/PWA — 192px, 512px)
- **Emboss on hardware** — GCS panels, UAV airframe, equipment cases
- **Engraving** — metal, acrylic, PCB silk-screen
- **Small badges** (below 32px where eagle detail is lost)
- **Browser tab** identifier

### Minimum Size
| Context | Minimum |
|---|---|
| Screen favicon | 16px (acceptable; 32px preferred) |
| Screen badge | 20px height |
| Print | 8mm height |
| Hardware engraving | 10mm height |

### Clear Space
**1× the monogram width** on all sides.

```
Example: UA monogram at 32px → 32px clear space all sides
Example: UA monogram at 512px app icon → 512px within a safe zone (use Apple/Google safe area guides)
```

### Color Variants
Same as Eagle Monogram — White, Slate Navy, Arctic White only.

---

## 03 — Wordmark

### Construction
**"Uraan AI"** typeset in Space Grotesk 800.

```css
font-family: 'Space Grotesk', sans-serif;
font-weight: 800;
letter-spacing: 0.05em;
```

The wordmark is always set as live text — never as a rasterised image — unless for logo lockup files intended for external parties.

### Color
- On dark: `#E8EDF5` (Frost White)
- On light: `#0F1623` (Slate Navy)
- **Never set in accent or status colors**

---

## 04 — Logo + Wordmark Lockup

### Horizontal Lockup (Primary)
```
[Eagle] ── [Uraan AI]
```
- Eagle monogram on the left
- Wordmark on the right
- Vertical centre-aligned
- Gap between mark and wordmark: **1× eagle height**

### Sizing Relationship
- Wordmark cap-height = **60–65% of eagle height**
- Do not adjust this ratio

### When to Use Lockup vs. Mark Alone
| Context | Use |
|---|---|
| Navigation bar (website) | Lockup (horizontal) |
| Social media cover | Lockup |
| Footer | Lockup or wordmark alone |
| App icon / favicon | UA monogram alone |
| Hardware | Eagle alone or UA monogram alone |
| Presentation cover | Eagle alone (large) + wordmark separately below |

---

## 05 — ENGAGE Logomark

ENGAGE is a product of Uraan AI and uses its own typographic treatment:

```
ENGAGE
font-family: 'Space Grotesk', sans-serif;
font-weight: 800;
letter-spacing: 0.08em;
text-transform: uppercase;
```

**ENGAGE never appears with the eagle monogram at the same visual level.** The eagle belongs to Uraan AI the company. Within the ENGAGE product UI, use the wordmark "ENGAGE" alone, or pair it with the UA monogram as a secondary app icon.

**ENGAGE wordmark color in the product UI:** `#E8EDF5` (Frost White)
**ENGAGE wordmark color on marketing site:** `#0F1623` (Slate Navy)

---

## 06 — What Never to Do

### Never do this with any mark:
1. **Stretch or distort** the proportions of any mark
2. **Rotate** any mark (including the eagle) — it is designed for one orientation only
3. **Apply gradients** to the fill of any mark
4. **Add drop shadow, glow, bevel, or emboss** effects digitally
5. **Outline or stroke** the mark with a contrasting color
6. **Place on a busy photographic background** without a solid-color overlay or backing shape
7. **Recreate the mark from scratch** using text or basic shapes — always use the provided SVG
8. **Use a rasterised PNG below the minimum sizes** — always use SVG for screen
9. **Animate the mark** (rotation, pulsing, morphing) without explicit brand team approval
10. **Place mark and ENGAGE wordmark at competing visual hierarchy** in the same layout

---

## 07 — File Index

| File | Format | Background | Primary Use |
|---|---|---|---|
| `eagle-monogram-white.svg` | SVG vector | Transparent (dark bg assumed) | Website, presentations |
| `ua-monogram-white.svg` | SVG vector | Transparent (dark bg assumed) | Favicon, app icon, hardware |
| `eagle-monogram-dark.svg` | SVG vector | Transparent (light bg assumed) | Light-mode website, print |
| `ua-monogram-dark.svg` | SVG vector | Transparent (light bg assumed) | Light-mode small contexts |
| `lockup-horizontal-white.svg` | SVG vector | Transparent (dark bg) | Navigation, social |
| `lockup-horizontal-dark.svg` | SVG vector | Transparent (light bg) | Light navigation, print |
| `favicon-32.png` | PNG raster | Transparent | Browser favicon |
| `favicon-16.png` | PNG raster | Transparent | Browser favicon (small) |
| `app-icon-512.png` | PNG raster | `#0F1623` bg | PWA / App stores |
| `app-icon-192.png` | PNG raster | `#0F1623` bg | Android PWA |
| `og-image.png` | PNG 1200×630 | `#0F1623` bg | Social sharing card |

> **Note:** Files marked as `dark.svg` need to be created by duplicating the white SVGs and changing `fill="#FFFFFF"` to `fill="#0F1623"` in the SVG source.

---

## 08 — SVG Source Notes

Both provided SVGs use:
```xml
fill="#FFFFFF" stroke="none"
transform="translate(0,1143) scale(0.1,-0.1)"
viewBox="130 250 830 650"
```

**To create dark variants:** open the SVG in any text editor, replace `fill="#FFFFFF"` with `fill="#0F1623"`. Save as `eagle-monogram-dark.svg` and `ua-monogram-dark.svg`.

**To create Arctic White variant:** replace `fill="#FFFFFF"` with `fill="#C8D8E8"`.

**To embed inline in HTML/React:**
```jsx
// Always include width and height explicitly
// Let CSS handle responsive scaling via max-width
<img
  src="/brand/eagle-monogram-white.svg"
  alt="Uraan AI"
  width="48"
  height="38"
  style={{ maxWidth: '100%' }}
/>
```

---

*Uraan AI Logo Usage Guide v1.0 — Confidential — © 2026 Uraan AI / Uraan Technologies*
