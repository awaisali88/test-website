interface SectionLabelProps {
  children: React.ReactNode
  className?: string
  light?: boolean
}

export function SectionLabel({ children, className = '', light = false }: SectionLabelProps) {
  return (
    <span
      className={`font-body text-[11px] font-medium uppercase tracking-[0.12em] ${
        light ? 'text-white/50' : 'text-[#8A9494]'
      } ${className}`}
    >
      {children}
    </span>
  )
}
