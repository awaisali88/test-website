'use client'

import { ScrollReveal } from '@/components/ui/ScrollReveal'
import { SectionLabel } from '@/components/ui/SectionLabel'
import { Eye, Activity, Clock, Shield, Users } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'

const CAPABILITIES: { icon: LucideIcon; title: string; desc: string }[] = [
  {
    icon: Eye,
    title: 'Real-time user tracking',
    desc: 'Head office sees every agent and user on the system — location, status, and current activity — at all times.',
  },
  {
    icon: Activity,
    title: 'Live mission execution visibility',
    desc: 'Watch missions unfold in real time — UAV telemetry, unit movements, and engagement activity across all teams.',
  },
  {
    icon: Clock,
    title: 'Full operational history',
    desc: 'Every action taken by every user is logged with a timestamped audit trail. Nothing is unrecorded.',
  },
  {
    icon: Shield,
    title: 'Role-based access hierarchy',
    desc: 'From Commander to field operator — each role has precisely scoped access. Authority flows top-down, with full approval workflows.',
  },
  {
    icon: Users,
    title: 'Multi-user simultaneous operations',
    desc: 'Multiple operators work on the same operational picture simultaneously. Changes propagate in real time across all connected users.',
  },
]

export function CommandArchitecture() {
  return (
    <section className="bg-[#F0F2F0] py-[120px]">
      <div className="max-w-content mx-auto px-6 lg:px-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          {/* Text */}
          <ScrollReveal variant="slideRight">
            <SectionLabel className="block mb-4">Command Architecture</SectionLabel>
            <h2 className="font-display font-[700] text-h2 text-[#0F1623]">
              Full visibility.
              <br />
              At every level.
            </h2>
            <p className="font-body text-[16px] text-[#5A6464] max-w-[520px] mt-4 leading-[1.7]">
              ENGAGE operates as a fully networked command system. The head office sees everything —
              every agent, every user, every action — in real time. Field operators see only what
              their role permits. Every decision, every movement, every mission execution is logged,
              tracked, and available for review.
            </p>
            <div className="mt-8 space-y-5">
              {CAPABILITIES.map((cap) => {
                const Icon = cap.icon
                return (
                  <div key={cap.title} className="flex gap-3">
                    <Icon size={18} className="text-[#0F1623] mt-[2px] shrink-0" />
                    <div>
                      <p className="font-body text-[14px] font-medium text-[#0F1623]">
                        {cap.title}
                      </p>
                      <p className="font-body text-[13px] text-[#5A6464] mt-1">{cap.desc}</p>
                    </div>
                  </div>
                )
              })}
            </div>
          </ScrollReveal>

          {/* Command Hierarchy Diagram */}
          <ScrollReveal variant="slideLeft" className="flex items-center justify-center">
            <svg viewBox="0 0 400 380" className="w-full max-w-[400px]" fill="none">
              {/* HQ Node */}
              <rect x="100" y="10" width="200" height="48" rx="8" fill="#0F1623" />
              <text
                x="200"
                y="39"
                textAnchor="middle"
                fill="white"
                fontSize="11"
                fontFamily="Inter"
                fontWeight="500"
              >
                HEAD OFFICE / COMMAND CENTER
              </text>

              {/* Arrow down */}
              <line x1="200" y1="58" x2="200" y2="90" stroke="#C8D8E8" strokeWidth="1" />
              <text
                x="230"
                y="78"
                fill="#8A9494"
                fontSize="9"
                fontFamily="Inter"
              >
                full visibility
              </text>

              {/* Commander + Intel Analyst */}
              <rect
                x="60"
                y="95"
                width="140"
                height="40"
                rx="8"
                fill="white"
                stroke="#D8DCD8"
              />
              <text
                x="130"
                y="120"
                textAnchor="middle"
                fill="#0F1623"
                fontSize="11"
                fontFamily="Inter"
                fontWeight="500"
              >
                COMMANDER
              </text>
              <rect
                x="220"
                y="95"
                width="140"
                height="40"
                rx="8"
                fill="white"
                stroke="#D8DCD8"
              />
              <text
                x="290"
                y="120"
                textAnchor="middle"
                fill="#0F1623"
                fontSize="11"
                fontFamily="Inter"
                fontWeight="500"
              >
                INTEL ANALYST
              </text>
              <line x1="200" y1="115" x2="220" y2="115" stroke="#C8D8E8" strokeWidth="1" />

              {/* Arrow down */}
              <line x1="130" y1="135" x2="130" y2="170" stroke="#C8D8E8" strokeWidth="1" />

              {/* Ops Officer */}
              <rect
                x="60"
                y="175"
                width="140"
                height="40"
                rx="8"
                fill="white"
                stroke="#D8DCD8"
              />
              <text
                x="130"
                y="200"
                textAnchor="middle"
                fill="#0F1623"
                fontSize="11"
                fontFamily="Inter"
                fontWeight="500"
              >
                OPS OFFICER
              </text>

              {/* Arrows to bottom */}
              <line x1="100" y1="215" x2="70" y2="260" stroke="#C8D8E8" strokeWidth="1" />
              <line x1="160" y1="215" x2="260" y2="260" stroke="#C8D8E8" strokeWidth="1" />

              {/* UAV Operator */}
              <rect
                x="10"
                y="265"
                width="140"
                height="40"
                rx="8"
                fill="white"
                stroke="#D8DCD8"
              />
              <text
                x="80"
                y="290"
                textAnchor="middle"
                fill="#0F1623"
                fontSize="11"
                fontFamily="Inter"
                fontWeight="500"
              >
                UAV OPERATOR
              </text>

              {/* Fire Support */}
              <rect
                x="200"
                y="265"
                width="180"
                height="40"
                rx="8"
                fill="white"
                stroke="#D8DCD8"
              />
              <text
                x="290"
                y="290"
                textAnchor="middle"
                fill="#0F1623"
                fontSize="11"
                fontFamily="Inter"
                fontWeight="500"
              >
                FIRE SUPPORT OFFICER
              </text>
            </svg>
          </ScrollReveal>
        </div>
      </div>
    </section>
  )
}
