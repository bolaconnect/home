import React from 'react'

interface CardProps {
  children: React.ReactNode
  variant?: 'default' | 'elevated' | 'outlined'
  title?: string
  subtitle?: string
  actions?: React.ReactNode
  hover?: boolean
  onClick?: () => void
  className?: string
}

const Card: React.FC<CardProps> = ({
  children,
  variant = 'default',
  title,
  subtitle,
  actions,
  hover = false,
  onClick,
  className = '',
}) => {
  const variantStyles = {
    default: 'bg-white border border-border-tertiary',
    elevated: 'bg-white shadow-md border border-border-tertiary',
    outlined: 'bg-white border-2 border-border-light',
  }

  const hoverStyles = hover || onClick ? 'hover:shadow-lg transition-shadow cursor-pointer' : ''

  return (
    <div
      className={`
        rounded-xl p-6
        ${variantStyles[variant]}
        ${hoverStyles}
        ${className}
      `}
      onClick={onClick}
    >
      {(title || subtitle || actions) && (
        <div className="flex items-start justify-between mb-4">
          <div>
            {title && (
              <h3 className="text-lg font-semibold text-text-primary mb-1">
                {title}
              </h3>
            )}
            {subtitle && (
              <p className="text-sm text-text-secondary">
                {subtitle}
              </p>
            )}
          </div>
          {actions && (
            <div className="flex items-center gap-2">
              {actions}
            </div>
          )}
        </div>
      )}
      {children}
    </div>
  )
}

export default Card
