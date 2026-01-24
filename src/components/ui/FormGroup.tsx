import React from 'react'

interface FormGroupProps {
  children: React.ReactNode
  label?: string
  error?: string
  helperText?: string
  required?: boolean
  className?: string
}

const FormGroup: React.FC<FormGroupProps> = ({
  children,
  label,
  error,
  helperText,
  required,
  className = '',
}) => {
  return (
    <div className={`w-full ${className}`}>
      {label && (
        <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
          {label}
          {required && <span className="text-error ml-1">*</span>}
        </label>
      )}
      {children}
      {error && (
        <p className="mt-1 text-xs text-error">{error}</p>
      )}
      {helperText && !error && (
        <p className="mt-1 text-xs text-text-secondary">{helperText}</p>
      )}
    </div>
  )
}

export default FormGroup
