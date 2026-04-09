'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { CountUp } from '@/components/ui/CountUp'
import { MODULE_COLORS } from '@/lib/engage-constants'
import { motion, useInView } from 'framer-motion'
import { useRef } from 'react'
import { staggerContainer, fadeUp } from '@/lib/animation'
import { Terminal, Eye, Globe, Layers, Shield, Brain } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const MODULES: {
  name: string
  tag: string
  color: string
  icon: LucideIcon
  desc: string
  featureCount: string
  capabilities: string[]
}[] = [
  {
    name: 'ENGAGE Command',
    tag: 'C4ISR \u00B7 Battle Management',
    color: MODULE_COLORS.command,
    icon: Terminal,
    desc: 'Centralized mission command interface for operational leadership. Real-time asset tracking, ORBAT management, force planning, and multi-user collaborative operations.',
    featureCount: '64',
    capabilities: [
      'Real-time situational awareness',
      'ORBAT visualization and management',
      'Multi-user collaborative command',
      'Role-based access and authority',
    ],
  },
  {
    name: 'ENGAGE Eyes',
    tag: 'UAV \u00B7 Drone Operations',
    color: MODULE_COLORS.eyes,
    icon: Eye,
    desc: 'Full UAV fleet command and control. Mission planning, real-time telemetry, swarm operations, and support for 30+ drone platforms across fixed-wing, rotary, and VTOL.',
    featureCount: '107',
    capabilities: [
      'Fleet management and telemetry',
      'Autonomous mission planning',
      'Swarm coordination',
      '30+ drone platform support',
    ],
  },
  {
    name: 'ENGAGE Terra',
    tag: 'GIS \u00B7 Geospatial Analysis',
    color: MODULE_COLORS.terra,
    icon: Globe,
    desc: 'Advanced 2D and 3D mapping with full geospatial analysis capabilities. Viewshed analysis, terrain profiling, range rings, and measurement tools for operational planning.',
    featureCount: '83',
    capabilities: [
      'CesiumJS 3D globe + OpenLayers 2D',
      'Viewshed and terrain analysis',
      'NATO MIL-STD-2525D symbology',
      'Drawing, annotation, and geometry tools',
    ],
  },
  {
    name: 'ENGAGE Horizon',
    tag: '3D Visualization \u00B7 Simulation',
    color: MODULE_COLORS.horizon,
    icon: Layers,
    desc: 'Full mission simulation environment with 3D terrain generation, scenario management, timeline playback, and combat simulation. Plan in simulation — execute on live assets.',
    featureCount: '37',
    capabilities: [
      '3D scenario generation and playback',
      'Sim-to-real mission execution',
      'Combat and training simulation',
      'Timeline and phase management',
    ],
  },
  {
    name: 'ENGAGE Shield',
    tag: 'Air & Missile Defense \u00B7 IAMD',
    color: MODULE_COLORS.shield,
    icon: Shield,
    desc: 'Integrated Air and Missile Defense management. Multi-radar fusion, ballistic and hypersonic threat tracking, weapon-target pairing, and engagement authority workflows.',
    featureCount: '37',
    capabilities: [
      'Multi-radar sensor fusion',
      'Ballistic and hypersonic tracking',
      'Weapon-target pairing',
      'Engagement authority and sequencing',
    ],
  },
  {
    name: 'ENGAGE Intel',
    tag: 'AI Intelligence \u00B7 Decision Support',
    color: MODULE_COLORS.intel,
    icon: Brain,
    desc: 'The AI intelligence layer spanning every module. Mission planning AI, threat analysis, force planning, document intelligence, and natural language query across all platform data.',
    featureCount: '184',
    capabilities: [
      'Natural language tactical queries',
      'AI-assisted mission planning',
      'Threat analysis and prediction',
      'Document intelligence and reporting',
    ],
  },
]

export function ModuleBreakdown() {
  const gridRef = useRef(null)
  const gridInView = useInView(gridRef, { once: true, margin: '-80px' })

  return (
    <section className="bg-[#F0F2F0] py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <ScrollReveal>
          <SectionLabel className="block mb-4">Platform Modules</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
            Six modules.
            <br />
            One unified platform.
          </h2>
        </ScrollReveal>
        <ScrollReveal delay={0.2}>
          <p className="font-body text-[16px] text-[#5A6464] max-w-[600px] mt-4 leading-[1.7]">
            Every module operates as part of a single integrated system. Clients activate only the
            modules relevant to their mission. All data — shared in real time across every active
            module.
          </p>
        </ScrollReveal>

        <motion.div
          ref={gridRef}
          className="grid grid-cols-1 lg:grid-cols-2 gap-6 mt-12"
          variants={staggerContainer}
          initial="hidden"
          animate={gridInView ? 'visible' : 'hidden'}
        >
          {MODULES.map((mod) => {
            const Icon = mod.icon
            return (
              <motion.div
                key={mod.name}
                variants={fadeUp}
                className="bg-white border border-[#D8DCD8] rounded-lg overflow-hidden hover:shadow-light-md hover:-translate-y-1 transition-all duration-200"
              >
                <div className="h-1" style={{ backgroundColor: mod.color }} />
                <div className="p-7">
                  <Icon size={40} style={{ color: mod.color }} />
                  <h3 className="font-display font-[700] text-[20px] text-[#0F1623] mt-4">
                    {mod.name}
                  </h3>
                  <span className="text-label text-[#8A9494] block mt-1">{mod.tag}</span>
                  <div className="h-[1px] bg-[#D8DCD8] my-4" />
                  <p className="font-body text-[14px] text-[#5A6464] leading-[1.6]">{mod.desc}</p>
                  <p className="font-body text-[12px] font-medium text-[#8A9494] mt-3">
                    <CountUp value={mod.featureCount} className="font-mono" /> Features
                  </p>
                  <ul className="mt-3 space-y-1">
                    {mod.capabilities.map((cap) => (
                      <li key={cap} className="font-body text-[13px] text-[#5A6464]">
                        &middot; {cap}
                      </li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            )
          })}
        </motion.div>
      </div>
    </section>
  )
}
