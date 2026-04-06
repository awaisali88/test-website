# Uraan AI — Master Brand Identity & Design System

> **COMMAND THE UNCHARTED.**
> *A Vertically Integrated Defense & Autonomy Ecosystem.*

---

## 1. Brand Essence: The "Precision Command"

Uraan AI is a systems company. Our identity must reflect the intersection of **Military Reliability**, **Industrial Strength**, and **Aerospace Future**. 

### Voice & Tone
- **Authoritative:** We speak with the confidence of an operator. No fluff.
- **Technical:** We value precision over persuasion. We use specific terminology (e.g., "MAVLink," "ISR," "Low-Latency").
- **Concise:** Information is high-density and low-friction.
- **Futuristic but Grounded:** We are "Anduril for South Asia"—building the future, but with hardware that can survive in a desert.

---

## 2. The Logo System

### 2.1 Primary Master (Horizontal)
**File:** `finalized-logo/svg/uraan_v5_2.svg`
- **Usage:** Website headers, corporate documents, GCS splash screens, and office signage.
- **Placement:** Prefers top-left alignment with generous "Clear Space" (equal to the height of the 'U' in Uraan).

### 2.2 Tactical Monogram (The UA Icon)
**File:** `finalized-logo/svg/uraan-favicon-white.svg`
- **Usage:** Favicons, mobile app icons, hardware engraving, and "Command Center" avatars.
- **Hardware Application:** This is the primary mark for laser-engraving on drone airframes, GCS chassis, and tactical patches.

---

## 3. Visual Language: 50/50 Ecosystem

Uraan AI is a dual-force company. The brand must feel equally at home on a **4K Command Center screen** and a **CNC-machined aluminum drone chassis**.

### 3.1 Digital UI (The "ENGAGE" Platform)
- **Aesthetic:** Glassmorphism, blurred backgrounds, and high-contrast telemetry.
- **Grid:** Strict 12-column grid for dashboards.
- **Motion:** Fast, "snappy" transitions (150ms–250ms) to imply high-performance processing.

### 3.2 Physical Marking (The Hardware Division)
- **Primary Finish:** Matte Black, Anodized Navy, or Tactical Gray.
- **Engraving:** Use the Tactical Monogram. Depth should be `0.2mm` for visibility without compromising structural integrity.
- **Labels:** Use **JetBrains Mono** for all physical serial numbers and part IDs.

---

## 4. Color Palette (The "Command" System)

| Layer | Hex | Tactical Usage |
|---|---|---|
| **Deep Navy (The Void)** | `#040D1A` | UI backgrounds, stealth airframes. |
| **Electric Cobalt (Primary)** | `#0057FF` | Action buttons, friendly ORBAT symbols. |
| **Signal Cyan (Telemetry)** | `#00C8FF` | Active data paths, active UAV telemetry. |
| **Hostile Red (Threat)** | `#FF2D55` | Hostile assets, critical system failures. |
| **Secure Green (Active)** | `#00D68F` | Successful link, encrypted tunnel active. |

---

## 5. Typography (The "Engineered" Stack)

### **Headlines: Space Grotesk (700/800)**
- **Role:** Branding, Hero Headlines, Product Titles.
- **Tracking:** `+5%` for a more expansive, technical feel.

### **Body: Inter (400/500)**
- **Role:** Documentation, navigation menu, operational reports.
- **Readability:** Optimized for long-duration monitor use in command centers.

### **Data: JetBrains Mono (400)**
- **Role:** Coordinates (Lat/Long), part numbers, serial IDs, and "Declassified" metadata.
- **Formatting:** Always use `UPPERCASE` for short labels.

---

## 6. Stationery & Corporate Assets

### 6.1 Business Cards
- **Stock:** Heavyweight matte black cardstock (400gsm+) or brushed aluminum.
- **Front:** Tactical Monogram (Spot UV or Embossed) in Electric Cobalt.
- **Back:** Name in **Space Grotesk**, details in **JetBrains Mono**. High-density technical layout.
- **Accent:** 1mm Cobalt painted edge.

### 6.2 Letterhead & Invoices
- **Header:** Horizontal Master logo top-left.
- **Watermark:** Subtle 5% opacity "UA" grid pattern in the background.
- **Footer:** Technical metadata (Company Reg, Address) in **JetBrains Mono** 8pt.

### 6.3 Tactical Folders
- **Exterior:** Matte Navy with laser-cut "UA" monogram.
- **Interior:** Blueprint-style grid pattern.

---

## 7. Apparel & Garments (Uraan Tactical Gear)

### 7.1 Tactical Patches (PVC/Embroidery)
- **Design:** Tactical Monogram only.
- **Color:** Black/Cobalt (Active) or Black/Gray (Stealth).
- **Attachment:** Hook-and-loop (Velcro) backing for field uniforms and gear.

### 7.2 Field T-Shirts & Hoodies
- **Print:** Technical "Blueprint" of the flagship UAV on the back.
- **Sleeve:** Tactical Monogram on the left shoulder.
- **Neck Label:** Heat-transferred technical specs (Material, Care, Size) in **JetBrains Mono**.

### 7.3 Operational Headwear
- **Cap:** Low-profile tactical cap, no top button (for headset compatibility).
- **Branding:** 3D Embroidery of the UA monogram on the front-left panel.

---

## 8. Social Media & Digital Presence

### 8.1 Profile Imagery
- **Avatar:** Tactical Monogram (White) on Deep Navy background.
- **Consistency:** Same avatar across LinkedIn, X (Twitter), Instagram, and GitHub.

### 8.2 Banners & Covers
- **Visual:** 3D Earth orbit imagery with Signal Cyan UI overlays.
- **Text:** "COMMAND THE UNCHARTED" in **Space Grotesk Bold**.

### 8.3 Content Templates
- **Post Styles:** "Intelligence Briefing" style with technical borders and JetBrains Mono metadata.
- **Video Watermark:** 20% opacity Tactical Monogram in the bottom-right corner.

---

## 9. Hardware & Vehicle Branding

### 9.1 UAV Airframes
- **Logo:** Tactical Monogram laser-etched or stenciled on the fuselage.
- **Warnings:** "CAUTION: ROTORS" and "ISR LINK ACTIVE" in JetBrains Mono (Signal Cyan).

### 9.2 Ground Control Stations (GCS)
- **Chassis:** Matte finish with the Horizontal Master logo on the lid.
- **Connectors:** Color-coded ports (Cobalt for Data, Cyan for Link).

### 9.3 Transport Cases (Pelican-style)
- **Exterior:** Large-scale "UA" stenciled in white or cobalt.
- **Internal:** Custom foam inserts with branded "Uraan AI" tool tags.

---

## 10. Implementation: CSS Variables

```css
:root {
  /* Core Brand Colors */
  --uai-bg-deep: #040D1A;
  --uai-accent-cobalt: #0057FF;
  --uai-accent-cyan: #00C8FF;
  
  /* Tactical Status */
  --uai-threat: #FF2D55;
  --uai-secure: #00D68F;
  --uai-warning: #FFAA00;

  /* Typography */
  --uai-font-brand: 'Space Grotesk', sans-serif;
  --uai-font-ui: 'Inter', sans-serif;
  --uai-font-data: 'JetBrains Mono', monospace;
}
```

---

*Uraan AI Master Brand Identity v1.2 — 2026-04-05*
