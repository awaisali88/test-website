// Uraan AI — Shared Constants

// TODO: Confirm these figures with Awais before launch
export const COMPANY_STATS = [
  { value: '15+', label: 'Years collective R&D experience' },
  { value: '8', label: 'Defense & intelligence domains covered' },
  { value: '12+', label: 'International standards implemented' },
  { value: '3', label: 'Active research programs' },
] as const

export const CAPABILITY_PILLARS = [
  {
    title: 'C4ISR Systems',
    color: '#4A9FD4',
    icon: 'Monitor' as const,
    body: 'Command, control, communications, computers, and intelligence — integrated into a single unified operational platform.',
    link: '/capabilities',
  },
  {
    title: 'UAV Platforms',
    color: '#00E87F',
    icon: 'Wind' as const,
    body: 'Full unmanned aerial vehicle design and manufacturing — airframes, payloads, datalinks, and ground control stations.',
    link: '/capabilities',
  },
  {
    title: 'Hardware Systems',
    color: '#C8D8E8',
    icon: 'Cpu' as const,
    body: 'Purpose-built ruggedized devices, handheld terminals, and communication hardware — designed to run our software and yours.',
    link: '/hardware',
  },
  {
    title: 'Intelligence Layer',
    color: '#9B6DFF',
    icon: 'Brain' as const,
    body: 'AI-native intelligence across every system — from tactical decision support to real-time data fusion and threat analysis.',
    link: '/capabilities',
  },
] as const

export const SECTORS = [
  {
    icon: 'Shield' as const,
    title: 'Defense & Military',
    body: 'Armed forces, border agencies, and intelligence organisations worldwide.',
  },
  {
    icon: 'Building2' as const,
    title: 'Government & Civil',
    body: 'National and municipal government bodies, emergency management, and law enforcement.',
  },
  {
    icon: 'Zap' as const,
    title: 'Critical Infrastructure',
    body: 'Energy, water, transportation, and port authorities requiring persistent surveillance.',
  },
  {
    icon: 'Lock' as const,
    title: 'Private Security',
    body: 'Industrial facilities, private estates, oil and gas operations, and mining installations.',
  },
  {
    icon: 'Map' as const,
    title: 'Border & Maritime',
    body: 'Extended perimeter monitoring, coastal surveillance, and patrol coordination.',
  },
  {
    icon: 'Search' as const,
    title: 'Search & Rescue',
    body: 'Aerial search operations, thermal imaging, and disaster response coordination.',
  },
] as const

export const RESEARCH_TAGS = [
  'Geospatial Intelligence',
  'UAV Autonomy',
  'Data Fusion',
  'GPS-Denied Navigation',
  'Tactical AI',
  'Encrypted Communications',
] as const
