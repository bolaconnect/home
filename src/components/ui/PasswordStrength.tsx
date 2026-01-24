import React from 'react'

interface PasswordStrengthProps {
  password: string
}

const PasswordStrength: React.FC<PasswordStrengthProps> = ({ password }) => {
  const getStrength = (pwd: string): { level: number; label: string; color: string } => {
    if (!pwd) return { level: 0, label: '', color: '' }
    
    let strength = 0
    if (pwd.length >= 8) strength++
    if (pwd.length >= 12) strength++
    if (/[a-z]/.test(pwd) && /[A-Z]/.test(pwd)) strength++
    if (/\d/.test(pwd)) strength++
    if (/[^a-zA-Z\d]/.test(pwd)) strength++
    
    if (strength <= 2) return { level: strength, label: 'Yếu', color: 'bg-error' }
    if (strength <= 3) return { level: strength, label: 'Trung bình', color: 'bg-warning' }
    return { level: strength, label: 'Mạnh', color: 'bg-success' }
  }

  const { level, label, color } = getStrength(password)

  if (!password) return null

  return (
    <div className="mt-2">
      <div className="flex items-center gap-2 mb-1">
        <div className="flex-1 h-1 bg-background-tertiary rounded-full overflow-hidden">
          <div
            className={`h-full ${color} transition-apple`}
            style={{ width: `${(level / 5) * 100}%` }}
          />
        </div>
        <span className="text-xs text-text-secondary">{label}</span>
      </div>
    </div>
  )
}

export default PasswordStrength
