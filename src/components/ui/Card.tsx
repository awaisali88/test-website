interface CardProps {
  children: React.ReactNode
  variant?: 'light' | 'dark'
  className?: string
  hover?: boolean
  onClick?: () => void
}

export function Card({
  children,
  variant = 'light',
  className = '',
  hover = true,
  onClick,
}: CardProps) {
  const base = 'rounded-lg transition-all duration-200'
  const variantClass =
    variant === 'light'
      ? `bg-white border border-[#D8DCD8] shadow-light-sm ${
          hover ? 'hover:shadow-light-md hover:-translate-y-1' : ''
        }`
      : `bg-[#141D2E] border border-[#2A3A5C]`

  return (
    <div
      className={`${base} ${variantClass} ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
    >
      {children}
    </div>
  )
}
