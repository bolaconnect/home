import React from 'react'

interface ToggleProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label?: string
  disabled?: boolean
  size?: 'sm' | 'md'
  className?: string
}

const Toggle: React.FC<ToggleProps> = ({
  checked,
  onChange,
  label,
  disabled = false,
  size = 'md',
  className = '',
}) => {
  const sizeStyles = {
    sm: 'w-9 h-5',
    md: 'w-11 h-6',
  }

  const thumbSizeStyles = {
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
  }

  const thumbTranslateStyles = {
    sm: checked ? 'translate-x-4' : 'translate-x-0.5',
    md: checked ? 'translate-x-5' : 'translate-x-0.5',
  }

  return (
    <label
      className={`
        inline-flex items-center gap-3 cursor-pointer
        ${disabled ? 'opacity-50 cursor-not-allowed' : ''}
        ${className}
      `}
    >
      <div className="relative inline-flex items-center">
        <input
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          disabled={disabled}
          className="sr-only"
        />
        <div
          className={`
            ${sizeStyles[size]}
            rounded-full transition-colors duration-200
            ${checked
              ? 'bg-primary'
              : 'bg-background-tertiary'
            }
            ${disabled ? 'cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          <div
            className={`
              ${thumbSizeStyles[size]}
              ${thumbTranslateStyles[size]}
              absolute top-0.5 left-0
              bg-white rounded-full
              transition-transform duration-200
              shadow-sm
            `}
          />
        </div>
      </div>
      {label && (
        <span className="text-sm text-text-primary">
          {label}
        </span>
      )}
    </label>
  )
}

export default Toggle
