import Link from 'next/link'

interface ButtonProps {
  children: React.ReactNode
  href?: string
  onClick?: () => void
  variant?: 'primary' | 'ghost'
  dark?: boolean
  size?: 'sm' | 'md'
  className?: string
}

export function Button({
  children,
  href,
  onClick,
  variant = 'primary',
  dark = false,
  size = 'md',
  className = '',
}: ButtonProps) {
  const base =
    'inline-flex items-center justify-center font-body font-medium transition-all duration-150 cursor-pointer rounded-md'
  const sizeClass = size === 'sm' ? 'text-[13px] px-4 py-2' : 'text-[14px] px-5 py-[10px]'

  const variantClass =
    variant === 'primary'
      ? dark
        ? 'bg-[#C8D8E8] text-[#0F1623] hover:bg-[#D8E6F2] active:scale-[0.98]'
        : 'bg-[#0F1623] text-[#F0F2F0] hover:bg-[#141D2E] active:scale-[0.98]'
      : 'bg-transparent border border-current hover:opacity-80 active:scale-[0.98]'

  const hoverLift = 'hover:-translate-y-[1px]'
  const classes = `${base} ${sizeClass} ${variantClass} ${hoverLift} ${className}`

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    )
  }

  return (
    <button onClick={onClick} className={classes}>
      {children}
    </button>
  )
}
