import React, { useState, useEffect } from 'react'
import { generate2FA, get2FARemainingTime, isValid2FASecret } from '../../utils/generate2FA'
import { copyToClipboard } from '../../utils/copyToClipboard'
import { CopyIcon } from '../icons'

interface TwoFactorCodeProps {
  secret: string
  onCopy?: (code: string) => void
  showCopyButton?: boolean
  clickable?: boolean
  className?: string
}

const TwoFactorCode: React.FC<TwoFactorCodeProps> = ({
  secret,
  onCopy,
  showCopyButton = true,
  clickable = false,
  className = '',
}) => {
  const [code, setCode] = useState<string>('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [remainingTime, setRemainingTime] = useState(30)

  const updateCode = async () => {
    if (!secret || !isValid2FASecret(secret)) {
      setError('Secret không hợp lệ')
      setLoading(false)
      return
    }

    try {
      setError(null)
      const newCode = await generate2FA(secret)
      setCode(newCode)
      setRemainingTime(get2FARemainingTime())
      setLoading(false)
    } catch (err) {
      setError('Lỗi tạo mã 2FA')
      setLoading(false)
      console.error(err)
    }
  }

  useEffect(() => {
    updateCode()

    // Update code mỗi giây để cập nhật remaining time
    const interval = setInterval(() => {
      const remaining = get2FARemainingTime()
      setRemainingTime(remaining)

      // Refresh code khi hết thời gian (mỗi 30 giây)
      if (remaining === 30) {
        updateCode()
      }
    }, 1000)

    return () => clearInterval(interval)
  }, [secret])

  const handleCopy = async () => {
    if (code) {
      const success = await copyToClipboard(code)
      if (success) {
        onCopy?.(code)
        // TODO: Show toast notification
      }
    }
  }

  if (error) {
    return (
      <span className={`text-xs text-error ${className}`}>
        {error}
      </span>
    )
  }

  if (loading) {
    return (
      <span className={`text-xs text-text-secondary ${className}`}>
        Đang tạo mã...
      </span>
    )
  }

  return (
    <div className={`flex items-center gap-2 ${className}`}>
      <span
        onClick={clickable ? handleCopy : undefined}
        className={`font-mono text-sm font-semibold text-text-primary ${
          clickable ? 'cursor-pointer hover:text-primary transition-colors' : ''
        }`}
        title={clickable ? 'Click để copy mã 2FA' : undefined}
      >
        {code}
      </span>
      <span className="text-[10px] text-text-secondary">
        ({remainingTime}s)
      </span>
      {showCopyButton && (
        <button
          onClick={handleCopy}
          className="text-text-secondary hover:text-primary transition-colors"
          title="Copy mã 2FA"
        >
          <CopyIcon size={14} />
        </button>
      )}
    </div>
  )
}

export default TwoFactorCode
