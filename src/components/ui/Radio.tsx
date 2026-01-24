import React from 'react'

interface RadioProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'checked' | 'onChange'> {
  label: string
  checked?: boolean
  onChange?: () => void
}

const Radio: React.FC<RadioProps> = ({ label, checked, onChange, className = '', ...props }) => {
  return (
    <label className={`flex items-center cursor-pointer ${className}`}>
      <input
        type="radio"
        checked={checked}
        onChange={onChange}
        className="w-4 h-4 text-primary border-border-light focus:ring-primary/20 focus:ring-2 transition-apple"
        {...props}
      />
      <span className="ml-2 text-base text-text-primary">{label}</span>
    </label>
  )
}

export default Radio
