interface BadgeProps {
  children: React.ReactNode
  variant?: 'success' | 'warning' | 'danger' | 'info' | 'neutral'
  className?: string
}

const variantStyles = {
  success: 'bg-[rgba(0,232,127,0.12)] text-[#00E87F]',
  warning: 'bg-[rgba(232,160,32,0.12)] text-[#E8A020]',
  danger: 'bg-[rgba(232,64,64,0.12)] text-[#E84040]',
  info: 'bg-[rgba(74,159,212,0.12)] text-[#4A9FD4]',
  neutral: 'bg-[rgba(200,216,232,0.12)] text-[#3A5A7A]',
}

export function Badge({ children, variant = 'neutral', className = '' }: BadgeProps) {
  return (
    <span
      className={`inline-flex items-center font-body text-[10px] font-medium uppercase tracking-[0.14em] px-[7px] py-[3px] rounded-sm ${variantStyles[variant]} ${className}`}
    >
      {children}
    </span>
  )
}
