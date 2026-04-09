export interface HardwareCategory {
  num: string
  title: string
  body: string
  capabilities: string[]
  modes: string
}

export const hardwareCategories: HardwareCategory[] = [
  { num: '01', title: 'Command & Control Terminals', body: 'Ruggedized command stations designed for operational headquarters and field command posts.', capabilities: ['Full ENGAGE platform terminal', 'Multi-display command interface', 'Encrypted network connectivity', 'Uninterruptible power configuration'], modes: 'Standalone \u00B7 Full-Stack \u00B7 Third-Party' },
  { num: '02', title: 'Customised Handheld Devices', body: 'Purpose-built ruggedized handhelds designed to run specific ENGAGE modules in the field.', capabilities: ['Role-specific ENGAGE module configuration', 'Sunlight-readable display', 'Glove-compatible touch interface', 'GPS, compass, and barometric sensors'], modes: 'Full-Stack \u00B7 Third-Party' },
  { num: '03', title: 'Communication Hardware', body: 'Encrypted datalinks, tactical radios, and team communication hardware for contested environments.', capabilities: ['Encrypted point-to-point datalinks', 'Tactical radio systems', 'UAV-to-GCS communication hardware', 'Mesh network nodes'], modes: 'Standalone \u00B7 Full-Stack \u00B7 Third-Party' },
  { num: '04', title: 'UAV Hardware', body: 'Complete unmanned aerial vehicle hardware — airframes, propulsion, payloads, and GCS.', capabilities: ['Fixed-wing, rotary, and VTOL airframes', 'Mission-specific payload integration', 'Ruggedized ground control stations', 'Encrypted UAV-to-GCS datalinks'], modes: 'Standalone \u00B7 Full-Stack \u00B7 Third-Party' },
  { num: '05', title: 'Sensor & Surveillance Systems', body: 'EO/IR payloads, gimbal systems, and ground-based sensor platforms for persistent surveillance.', capabilities: ['Electro-optical and infrared cameras', 'Stabilised gimbal platforms', 'Ground-based perimeter sensors', 'Real-time video processing'], modes: 'Standalone \u00B7 Full-Stack \u00B7 Third-Party' },
  { num: '06', title: 'Custom Hardware Development', body: 'If your mission requires hardware that does not exist yet — we will design and build it.', capabilities: ['Mission requirements → specification', 'Prototype design and fabrication', 'Environmental and operational testing', 'Production and delivery'], modes: 'Any configuration' },
]
