export interface ResearchExample {
  research: string
  product: string
  phase: string
  phaseStatus: 'active' | 'completed' | 'deployed'
}

export const researchExamples: ResearchExample[] = [
  { research: 'GPS-denied UAV navigation', product: 'ENGAGE Eyes \u2014 autonomous navigation capability', phase: 'Research completed \u2192 In integration', phaseStatus: 'active' },
  { research: 'Real-time MIL-STD-2525D symbol rendering', product: 'ENGAGE Terra \u2014 NATO symbology layer', phase: 'Deployed in product', phaseStatus: 'deployed' },
  { research: 'Multi-source data fusion architecture', product: 'ENGAGE Intel \u2014 real-time data fusion', phase: 'Active research program', phaseStatus: 'active' },
]
