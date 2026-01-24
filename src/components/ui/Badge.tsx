import React from 'react'

interface BadgeProps {
  children: React.ReactNode
  variant?: 'default' | 'success' | 'error' | 'warning' | 'info'
  size?: 'sm' | 'md'
  dot?: boolean
  className?: string
}

const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  className = '',
}) => {
  const variantStyles = {
    default: 'bg-background-tertiary text-text-primary',
    success: 'bg-success/10 text-success',
    error: 'bg-error/10 text-error',
    warning: 'bg-warning/10 text-warning',
    info: 'bg-primary/10 text-primary',
  }

  const sizeStyles = {
    sm: 'h-5 px-2 text-xs',
    md: 'h-5 px-2 text-xs',
  }

  return (
    <span
      className={`
        inline-flex items-center rounded-full font-medium
        ${variantStyles[variant]}
        ${sizeStyles[size]}
        ${className}
      `}
    >
      {dot && (
        <span
          className={`w-2 h-2 rounded-full mr-1.5 ${
            variant === 'success'
              ? 'bg-success'
              : variant === 'error'
              ? 'bg-error'
              : 'bg-text-tertiary'
          }`}
        />
      )}
      {children}
    </span>
  )
}

export default Badge
