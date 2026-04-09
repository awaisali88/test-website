'use client'

import { useState } from 'react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { motion, AnimatePresence } from 'framer-motion'

const WORKFLOWS = [
  {
    num: '01',
    name: 'Situational Awareness',
    desc: 'Build the operational picture',
    capabilities: [
      'Mapping and layer management',
      'Real-time asset and unit tracking',
      'Military symbology and ORBAT display',
      'Intelligence overlay and sensor feeds',
      'Collaborative multi-user awareness',
    ],
  },
  {
    num: '02',
    name: 'Mission Planning',
    desc: 'Design the operation',
    capabilities: [
      'Route and waypoint creation',
      'Control measures and phase lines',
      'UAV mission setup and preflight',
      'Threat mapping and risk assessment',
      'Simulation and rehearsal',
    ],
  },
  {
    num: '03',
    name: 'Execution & Control',
    desc: 'Command the mission',
    capabilities: [
      'Real-time UAV fleet command',
      'Air and missile defense engagement',
      'Multi-user role-based coordination',
      'Live telemetry and status feeds',
      'Dynamic retasking and replanning',
    ],
  },
  {
    num: '04',
    name: 'Analysis & Reporting',
    desc: 'Assess and document',
    capabilities: [
      'Terrain and visibility analysis',
      'Measurement and range tools',
      'Mission data export',
      'Report generation',
      'After-action review',
    ],
  },
]

export function MissionWorkflows() {
  const [active, setActive] = useState(0)

  return (
    <section className="bg-white py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="text-center max-w-[560px] mx-auto">
          <ScrollReveal>
            <SectionLabel className="block mb-4">Mission Workflows</SectionLabel>
          </ScrollReveal>
          <ScrollReveal delay={0.1}>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
              From awareness to execution.
            </h2>
          </ScrollReveal>
          <ScrollReveal delay={0.2}>
            <p className="font-body text-[16px] text-[#5A6464] mt-4 leading-[1.7]">
              ENGAGE supports four distinct mission workflows — each designed around how operators
              actually work, from building the picture to executing the mission.
            </p>
          </ScrollReveal>
        </div>

        {/* Workflow Steps */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mt-16">
          {WORKFLOWS.map((wf, i) => (
            <div key={wf.num} className="flex items-center gap-4">
              <button
                onClick={() => setActive(i)}
                className="flex flex-col items-center gap-2 cursor-pointer"
              >
                <div
                  className={`w-14 h-14 rounded-full border-2 flex items-center justify-center transition-all duration-200 ${
                    active === i
                      ? 'bg-[#0F1623] border-[#0F1623] text-white'
                      : 'bg-transparent border-[#0F1623] text-[#0F1623]'
                  }`}
                >
                  <span className="font-display font-[700] text-[13px]">{wf.num}</span>
                </div>
                <span className="font-display font-[700] text-[14px] text-[#0F1623] text-center max-w-[120px]">
                  {wf.name}
                </span>
              </button>
              {i < WORKFLOWS.length - 1 && (
                <div className="hidden sm:block w-12 h-[2px] border-t-2 border-dashed border-[#D8DCD8]" />
              )}
            </div>
          ))}
        </div>

        {/* Detail Panel */}
        <div className="mt-12 max-w-[640px] mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={active}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="bg-[#F0F2F0] rounded-lg p-8"
            >
              <p className="font-display font-[700] text-[18px] text-[#0F1623]">
                {WORKFLOWS[active].desc}
              </p>
              <ul className="mt-4 space-y-2">
                {WORKFLOWS[active].capabilities.map((cap) => (
                  <li key={cap} className="font-body text-[14px] text-[#5A6464]">
                    &middot; {cap}
                  </li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}
