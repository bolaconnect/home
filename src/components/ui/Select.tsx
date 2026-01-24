import React from 'react'

interface SelectOption {
  value: string
  label: string
  disabled?: boolean
}

interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
  label?: string
  error?: string
  helperText?: string
  required?: boolean
  options: SelectOption[]
  placeholder?: string
}

const Select: React.FC<SelectProps> = ({
  label,
  error,
  helperText,
  required,
  options,
  placeholder,
  className = '',
  ...props
}) => {
  return (
    <div className="w-full">
      {label && (
        <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      <select
        className={`
          w-full h-11 px-4 py-3
          bg-white border rounded-md
          text-base text-text-primary
          transition-apple focus-ring
          ${error 
            ? 'border-error focus:border-error focus:ring-error/20' 
            : 'border-border-light focus:border-primary'
          }
          disabled:bg-background-tertiary disabled:cursor-not-allowed
          ${className}
        `}
        {...props}
      >
        {placeholder && (
          <option value="" disabled>
            {placeholder}
          </option>
        )}
        {options.map((option) => (
          <option
            key={option.value}
            value={option.value}
            disabled={option.disabled}
          >
            {option.label}
          </option>
        ))}
      </select>
      {error && (
        <p className="mt-1 text-xs text-error">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1 text-xs text-text-secondary">{helperText}</p>
      )}
    </div>
  )
}

export default Select
