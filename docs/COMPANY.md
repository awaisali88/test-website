# Uraan AI — Company Profile

> *Command the Uncharted.*

---

## Overview

**Uraan AI** is a vertically integrated C4I + UAV systems company headquartered in Pakistan, building everything in-house — from aircraft hardware and onboard electronics to mission control software and command-and-control platforms. No third-party integration. No bolt-on modules from other vendors. Every layer of the stack — hardware, firmware, software, platform — is designed, built, and maintained by Uraan AI.

The company's flagship product is **ENGAGE**, a modular C4I and UAV mission control platform that serves defense, government, and commercial clients across multiple verticals.

**Website:** [uraanai.com](https://uraanai.com)
**ENGAGE Docs:** [docs.engage.uraanai.com](https://docs.engage.uraanai.com)

---

## Vision

To become South Asia's leading full-stack defense and intelligence technology company — a sovereign alternative to Western defense tech giants — delivering world-class C4I, unmanned systems, and battle management capabilities built entirely in-house.

---

## Mission

To design, manufacture, and deploy vertically integrated command, control, communications, computers, and intelligence (C4I) systems alongside unmanned aerial vehicles (UAVs) that give operators complete situational awareness, mission planning capability, and real-time execution control — all from a single, unified platform.

---

## What We Build

### C4I Stack (Command, Control, Communications, Computers & Intelligence)

| Capability | Description |
|---|---|
| **Command Systems** | Centralized mission command interfaces for operational leadership |
| **Control Systems** | Real-time control of assets, platforms, and operations |
| **Communications** | Full comms stack — hardware radios, encryption, and software-defined networking |
| **Computers / Computing** | Ruggedized computing infrastructure for field and command center deployment |
| **Intelligence Systems** | Data fusion, analysis, and intelligence production pipelines |
| **ISR (Surveillance & Reconnaissance)** | Sensor integration, video feeds, and real-time surveillance overlays |

### UAV Division (Unmanned Aerial Vehicles)

| Capability | Description |
|---|---|
| **UAV Hardware** | Full aircraft design and manufacturing — airframes, propulsion, structures |
| **Onboard Camera Systems** | EO/IR payloads, gimbal systems, and video processing |
| **Onboard Reconnaissance** | Sensor packages for ISR, mapping, and target acquisition |
| **Communication Hardware** | Datalinks, telemetry radios, and encrypted UAV-to-GCS links |
| **Ground Control Systems (GCS)** | Ruggedized hardware stations for UAV operation |
| **Mission Control Software** | Full UAV mission planning, execution, and monitoring |

### Battle Management & C2 Layer

| Capability | Description |
|---|---|
| **Battle Visualization System (BMS)** | Full 2D/3D GIS with tactical overlays |
| **ORBAT Visualization** | Real-time Order of Battle display and management |
| **Mission Planning** | Route planning, waypoints, objectives, threat mapping |
| **Training & Simulation** | Full simulation environment for mission rehearsal |
| **Sim-to-Real Execution** | Plan in simulation → execute the same mission on live systems |

---

## ENGAGE Platform — Flagship Product

**ENGAGE** (Enhanced Network for Global Awareness and Guided Engagements) is Uraan AI's flagship C4ISR platform — a comprehensive, self-contained, AI-powered command and control system designed for isolated defense networks and commercial operations.

### Platform at a Glance

| Metric | Value |
|---|---|
| **Total Features** | 480 |
| **Capability Modules** | 13 |
| **Mission Workflows** | 4 |
| **Development Phases** | 6 |
| **AI Features** | 184 across 8 domains |

### Core Capabilities

| Module | Features | Description |
|---|---|---|
| **Mapping & Visualization** | 64 | CesiumJS 3D globe + OpenLayers 2D map, terrain, viewshed analysis |
| **Layer Management** | 20 | Hierarchical layers, drag-and-drop, cascading visibility |
| **Drawing & Geometry** | 42 | Points, lines, polygons, tactical feature creation |
| **Military Symbology** | 27 | MIL-STD-2525D / APP-6 compliant NATO symbols, ORBAT tree |
| **Control Measures** | 30 | Phase lines, boundaries, attack arrows, fire support graphics |
| **UAV Command & Control** | 107 | Fleet management, telemetry, mission planning, swarm ops, 30+ drone platforms |
| **Integrated Air & Missile Defense** | 37+ | Radar, missile systems, ballistic tracking, hypersonic threats, weapon-target pairing |
| **Simulation** | 37 | Scenario management, timeline playback, combat simulation, training mode |
| **Measurement & Analysis** | 19 | Distance, bearing, terrain analysis, range rings |
| **File Management** | 37 | Google Drive-style interface for mission assets with security classification |
| **Collaboration** | 10 | Real-time multi-user editing, cursor awareness, role-based access |
| **Integration** | 20 | KML/KMZ, GeoJSON, Shapefile, MAVLink, CoT, STANAG 4586 |
| **Interface** | 30 | Dark mode primary, dockable panels, 24/7 operations optimized |

### AI Intelligence Layer

184 AI features across 8 domains:
- Mission planning AI
- Force planning AI
- Threat analysis AI
- Scenario AI
- Document intelligence
- Tactical Data Link AI
- Decision support
- Natural language query (AI chat)

### Technology Stack

| Layer | Technologies |
|---|---|
| **Frontend** | Vue 3, Nuxt 3, TypeScript, Pinia, Tailwind CSS |
| **Mapping** | CesiumJS (3D), OpenLayers (2D) |
| **Military Standards** | MIL-STD-2525D, STANAG 4586, MAVLink, Cursor on Target (CoT) |
| **Backend** | Supabase, Edge Functions, WebSocket Realtime |
| **UAV Protocols** | MAVLink 1.0/2.0, ROS2 Bridge, STANAG 4586, JTIDS |
| **Tactical Data Links** | Link 16, PDL-17, CoT/ATAK interop |
| **Architecture** | Offline-first, edge computing, GPS-denied operation capable |

### Mission Workflows

1. **Situational Awareness** — Build the operational picture (mapping, layers, symbology, real-time tracking)
2. **Mission Planning** — Route/waypoint creation, control measures, phase lines, UAV mission setup
3. **Execution & Control** — Real-time UAV fleet command, defense engagement, multi-user coordination
4. **Analysis & Reporting** — Terrain/visibility analysis, measurement, report generation, data export

### User Roles

| Role | Focus |
|---|---|
| **Commander** | Full access, situational awareness, approval authority |
| **Operations Officer** | Mission planning and execution |
| **UAV Operator** | UAV command and control |
| **Intelligence Analyst** | Situational awareness, analysis, annotation |
| **Fire Support Officer** | Fire support planning and coordination |

### Key Differentiators vs. Other C4ISR Platforms

- **Self-contained** — Full functionality in isolated/disconnected networks
- **Offline-first** — Works without internet; syncs when connected
- **AI-native** — 184 AI features embedded across every module, not bolted on
- **Sim-to-real** — Plan in simulation → execute on real assets on the same platform
- **Modern stack** — Vue 3 / Nuxt 3 web-native platform, not legacy desktop software
- **Modular** — Clients pick only the modules they need
- **Multi-standard** — MAVLink, STANAG 4586, CoT, Link 16 interoperability

### Deployed Infrastructure

- **Documentation:** [docs.engage.uraanai.com](https://docs.engage.uraanai.com)
- **Authentication:** [auth.engage.uraanai.com](https://auth.engage.uraanai.com)
- **Docs Source:** [github.com/uai-engage/engage-docs](https://github.com/uai-engage/engage-docs) (private)

---

## Client Verticals

Uraan AI's modular platform model means any client — from a military unit to a commercial farm — accesses only the capabilities relevant to their mission.

| Vertical | Use Case |
|---|---|
| **Defense / Military** | Full C4ISR, battle management, UAV operations, mission planning |
| **Border Management** | Surveillance, intrusion detection, patrol coordination |
| **City / Municipal Government** | Urban surveillance, infrastructure monitoring, emergency coordination |
| **Agriculture** | Precision farming, crop surveillance, area mapping |
| **Search & Rescue** | Aerial search, thermal imaging, coordination with ground teams |
| **Logistics / Delivery** | Package delivery (military supply drops + commercial last-mile) |
| **Private Enterprise** | Custom module selection for any organization needing ISR or C2 |

---

## UAV Use Cases

- Surveillance & persistent monitoring
- Mapping & geospatial surveying
- Scientific research
- Search & rescue operations
- Military reconnaissance
- Package delivery (military + commercial)
- Precision agriculture

---

## Competitive Positioning

### The "Anduril for South Asia"

Uraan AI occupies a unique position: full vertical integration from hardware to platform, comparable to the world's leading defense tech companies but purpose-built for the South Asian market.

### Comparable Companies

| Company | What They Do | How Uraan AI Compares |
|---|---|---|
| **Anduril Industries** (USA) | Autonomous defense systems, Lattice OS platform | Uraan AI builds similar hardware + software vertical integration, but with South Asian market focus and full in-house manufacturing |
| **Palantir Technologies** (USA) | Data analytics, Gotham (defense), Foundry (commercial) | ENGAGE's intelligence and data fusion layer is comparable to Gotham; Uraan AI adds hardware (UAVs, GCS, comms) that Palantir doesn't build |
| **L3Harris Technologies** (USA) | C4ISR systems, comms, sensors | Similar capability scope; Uraan AI is more agile and platform-native vs. L3Harris's legacy system integration approach |
| **Lockheed Martin** (USA) | Full-spectrum defense: aircraft, C4I, space | LM is the scale benchmark; Uraan AI matches the vertical integration philosophy at startup scale |
| **Baykar** (Turkey) | TB2/Akıncı UAVs, GCS | Closest UAV-side comparable; Uraan AI goes further with full C4I + BMS platform, not just drone + controller |
| **TAI (Turkish Aerospace)** (Turkey) | UAVs, aircraft, avionics | Similar to Baykar comparison; Uraan AI's software platform layer is deeper |

### Reference Products / Platforms

| Product | Relevance |
|---|---|
| **ATAK** (Android Team Awareness Kit) | Tactical awareness app used by US military; ENGAGE's mobile/field interface serves a similar role |
| **Palantir Gotham** | Defense intelligence platform; ENGAGE's data fusion and visualization capabilities parallel this |
| **orbmapper.app** | Open-source ORBAT mapping; ENGAGE includes this as a built-in capability |
| **Salesforce** (model, not competitor) | Modular platform where clients pick modules; ENGAGE follows the same SaaS-style modularity for defense/commercial |

### Key Differentiators

1. **Full vertical integration** — Hardware → firmware → software → platform, all in-house
2. **Modular platform model** — Not a monolithic defense product; clients pick what they need
3. **Dual-use by design** — Military and commercial from day one, not a defense product trying to pivot commercial
4. **Regional sovereignty** — Built in Pakistan for South Asian clients; no dependency on Western export licenses
5. **Sim-to-real pipeline** — Train and plan in simulation, execute on the same platform with real assets
6. **Cost advantage** — South Asian development and manufacturing costs vs. Western competitors

---

## Brand Identity

### Name

**Uraan** (اُڑان) — Urdu for "flight" / "to soar" — reflecting both the UAV division and the company's ambition.

### Brand Colors

| Color | Hex | Usage |
|---|---|---|
| **Deep Navy** | Background | Primary background, conveys authority and depth |
| **Electric Sky** | `#00BFFF` | Primary accent — technology, precision, sky/aerospace |
| **Signal Green** | `#00E87F` | Secondary accent — status indicators, success states, operational readiness |

### Typography

- **Primary:** Space Grotesk — modern, geometric, technical
- **Usage:** Headlines, UI, brand materials

### Tagline

> *Command the Uncharted.*

### Logo

- **Primary mark:** Eagle with integrated UA letterform — bold, aggressive, aviation-forward
- **Secondary mark / Favicon:** UA monogram — the core U+A shape extracted from the eagle, works at 16px
- **Requirements:** Engraveable on hardware (thick strokes, no hair-thin lines, readable at 1cm scale)

---

## Scale & Ambition

- **Current stage:** Building and deploying first platform modules
- **Regional focus:** South Asia — Pakistan and neighboring markets
- **Export potential:** Middle East, Southeast Asia, Africa — markets underserved by Western defense tech
- **Long-term:** Become the sovereign defense tech platform for emerging markets

---

## Summary

Uraan AI is not a drone company. It's not a software company. It's a *systems company* — building the full stack from airframes to battle management, from radios to real-time intelligence, from simulation to live operations. Everything in-house. Everything integrated. Everything modular.

The goal is simple: give operators — whether military commanders, border agencies, city administrators, or commercial enterprises — complete command and control of their domain, from a single platform they can trust because every layer was built for them.

*Uraan AI. Command the Uncharted.* 🚀
