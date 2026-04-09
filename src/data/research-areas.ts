export interface ResearchArea {
  color: string
  status: 'Active' | 'Completed'
  domain: string
  title: string
  body: string
  contribution: string
}

export const researchAreas: ResearchArea[] = [
  { color: '#4A9FD4', status: 'Completed', domain: 'Geospatial \u00B7 Terrain Analysis', title: 'Geospatial Intelligence & Terrain Analysis', body: 'Research into real-time geospatial data processing, terrain modelling, viewshed analysis, and the integration of multi-source geographical datasets into operational command interfaces.', contribution: '\u2192 Contributes to: ENGAGE Terra module' },
  { color: '#00E87F', status: 'Active', domain: 'UAV \u00B7 Autonomy \u00B7 Navigation', title: 'UAV Autonomy & GPS-Denied Navigation', body: 'Research into autonomous UAV operation in GPS-denied and communications-contested environments \u2014 including visual navigation, terrain-referenced positioning, and resilient autonomous decision-making.', contribution: '\u2192 Contributes to: ENGAGE Eyes module \u00B7 UAV Hardware' },
  { color: '#9B6DFF', status: 'Active', domain: 'Data Fusion \u00B7 Real-Time Processing', title: 'Real-Time Multi-Source Data Fusion', body: 'Research into architectures for fusing heterogeneous data streams \u2014 sensor feeds, intelligence reports, UAV telemetry, and communication intercepts \u2014 into a unified, coherent operational picture in real time.', contribution: '\u2192 Contributes to: ENGAGE Intel \u00B7 ENGAGE Command' },
  { color: '#C8D8E8', status: 'Completed', domain: 'Military Standards \u00B7 Symbology', title: 'Military Symbology & Standards Compliance', body: 'Deep research into MIL-STD-2525D, APP-6, and associated NATO symbology standards \u2014 including implementation methodology for real-time tactical symbol rendering at scale on modern web platforms.', contribution: '\u2192 Contributes to: ENGAGE Terra \u00B7 ENGAGE Command' },
  { color: '#E8A020', status: 'Active', domain: 'Artificial Intelligence \u00B7 Decision Support', title: 'AI for Tactical Decision Support', body: 'Research into machine learning models and AI systems for tactical applications \u2014 threat classification, course-of-action analysis, pattern-of-life detection, and natural language interfaces for operational data.', contribution: '\u2192 Contributes to: ENGAGE Intel module (all 8 AI domains)' },
  { color: '#E84040', status: 'Active', domain: 'Communications \u00B7 Encryption', title: 'Encrypted Communications in Contested Environments', body: 'Research into robust encrypted communication protocols for degraded and contested electromagnetic environments \u2014 including frequency-hopping, mesh networking, and low-probability-of-intercept communication techniques.', contribution: '\u2192 Contributes to: Communication Hardware \u00B7 ENGAGE platform' },
  { color: '#4A9FD4', status: 'Completed', domain: 'Simulation \u00B7 Mission Transfer', title: 'Sim-to-Real Mission Transfer', body: 'Research into methodologies for planning, rehearsing, and validating missions in simulation environments \u2014 and transferring those plans directly to live systems without manual reconfiguration.', contribution: '\u2192 Contributes to: ENGAGE Horizon module' },
  { color: '#00E87F', status: 'Active', domain: 'Hardware \u00B7 Miniaturisation', title: 'Hardware Design for Field-Deployable Systems', body: 'Research into hardware design principles for field-deployable defense systems \u2014 ruggedisation standards, power management, thermal performance, and miniaturisation for handheld and UAV-mounted applications.', contribution: '\u2192 Contributes to: All Hardware product categories' },
]
