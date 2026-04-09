'use client'

import { useRef, useState, useCallback } from 'react'
import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Badge } from '@/components/ui/Badge'
import { Star, ClipboardList, Wind, Search, Crosshair } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const ROLES: {
  icon: LucideIcon
  title: string
  badge: string
  badgeVariant: 'success' | 'info' | 'warning' | 'neutral'
  desc: string
  access: string[]
}[] = [
  {
    icon: Star,
    title: 'Commander',
    badge: 'Full Access',
    badgeVariant: 'success',
    desc: 'Complete platform access, situational awareness across all modules, and final approval authority over mission execution.',
    access: ['All modules active', 'Approval workflows', 'Strategic overview'],
  },
  {
    icon: ClipboardList,
    title: 'Operations Officer',
    badge: 'Mission Planning',
    badgeVariant: 'info',
    desc: 'End-to-end mission design and execution coordination — from route planning to live operational command.',
    access: ['Mission planning tools', 'Execution coordination', 'Control measures'],
  },
  {
    icon: Wind,
    title: 'UAV Operator',
    badge: 'ENGAGE Eyes',
    badgeVariant: 'success',
    desc: 'Dedicated UAV command interface — full fleet visibility, mission execution, telemetry monitoring, and swarm coordination.',
    access: ['Fleet command', 'Mission execution', 'Swarm operations'],
  },
  {
    icon: Search,
    title: 'Intelligence Analyst',
    badge: 'ISR \u00B7 Analysis',
    badgeVariant: 'info',
    desc: 'Situational awareness, overlay management, sensor integration, annotation, and intelligence production from the operational picture.',
    access: ['ISR overlays', 'Annotation tools', 'Analysis workflows'],
  },
  {
    icon: Crosshair,
    title: 'Fire Support Officer',
    badge: 'ENGAGE Shield',
    badgeVariant: 'warning',
    desc: 'Fire support planning, IAMD coordination, weapon-target pairing, and engagement sequence management.',
    access: ['Fire support planning', 'IAMD coordination', 'Engagement authority'],
  },
]

export function UserRoles() {
  const scrollRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    if (!scrollRef.current) return
    setIsDragging(true)
    setStartX(e.pageX - scrollRef.current.offsetLeft)
    setScrollLeft(scrollRef.current.scrollLeft)
  }, [])

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (!isDragging || !scrollRef.current) return
      e.preventDefault()
      const x = e.pageX - scrollRef.current.offsetLeft
      const walk = (x - startX) * 1.5
      scrollRef.current.scrollLeft = scrollLeft - walk
    },
    [isDragging, startX, scrollLeft]
  )

  const onMouseUp = useCallback(() => setIsDragging(false), [])

  return (
    <section className="bg-[#F0F2F0] py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <ScrollReveal>
          <SectionLabel className="block mb-4">Built for Operators</SectionLabel>
        </ScrollReveal>
        <ScrollReveal delay={0.1}>
          <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
            Every role. One platform.
          </h2>
        </ScrollReveal>
      </div>

      {/* Horizontal scroll container */}
      <div className="relative mt-10">
        <div
          ref={scrollRef}
          className="flex gap-6 overflow-x-auto px-6 lg:px-20 pb-4 cursor-grab active:cursor-grabbing"
          style={{ scrollbarWidth: 'none' }}
          onMouseDown={onMouseDown}
          onMouseMove={onMouseMove}
          onMouseUp={onMouseUp}
          onMouseLeave={onMouseUp}
        >
          {ROLES.map((role) => {
            const Icon = role.icon
            return (
              <div
                key={role.title}
                className="shrink-0 w-[240px] bg-white border border-[#D8DCD8] rounded-lg p-6"
              >
                <Icon size={24} className="text-[#0F1623]" />
                <h3 className="font-display font-[700] text-[16px] text-[#0F1623] mt-4">
                  {role.title}
                </h3>
                <Badge variant={role.badgeVariant} className="mt-2">
                  {role.badge}
                </Badge>
                <p className="font-body text-[13px] text-[#5A6464] mt-3 leading-[1.6]">
                  {role.desc}
                </p>
                <ul className="mt-3 space-y-1">
                  {role.access.map((a) => (
                    <li key={a} className="font-body text-[12px] text-[#5A6464]">
                      &middot; {a}
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
        {/* Right fade mask */}
        <div className="absolute top-0 right-0 w-16 h-full bg-gradient-to-l from-[#F0F2F0] to-transparent pointer-events-none" />
      </div>
    </section>
  )
}
