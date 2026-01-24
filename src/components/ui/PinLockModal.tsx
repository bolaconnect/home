import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import Button from './Button'
import { LockIcon } from '../icons'

interface PinLockModalProps {
  isOpen: boolean
  onUnlock: (pin: string) => boolean
  onClose?: () => void
}

const PinLockModal: React.FC<PinLockModalProps> = ({
  isOpen,
  onUnlock,
  onClose,
}) => {
  const [pin, setPin] = useState<string[]>(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (isOpen) {
      setPin(['', '', '', '', '', ''])
      setError('')
      setTimeout(() => {
        inputRefs.current[0]?.focus()
      }, 100)
    }
  }, [isOpen])

  const handlePinChange = (index: number, value: string) => {
    if (value.length > 1) return
    if (!/^\d*$/.test(value)) return

    const newPin = [...pin]
    newPin[index] = value
    setPin(newPin)
    setError('')

    // Auto focus next input
    if (value && index < 5) {
      inputRefs.current[index + 1]?.focus()
    }

    // Auto submit when all 6 digits are entered
    if (newPin.every(digit => digit !== '') && newPin.join('').length === 6) {
      handleSubmit(newPin.join(''))
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace' && !pin[index] && index > 0) {
      inputRefs.current[index - 1]?.focus()
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, 6)
    if (!/^\d+$/.test(pastedData)) return

    const newPin = pastedData.split('').concat(Array(6 - pastedData.length).fill(''))
    setPin(newPin)
    setError('')

    if (pastedData.length === 6) {
      handleSubmit(pastedData)
    } else {
      inputRefs.current[pastedData.length]?.focus()
    }
  }

  const handleSubmit = (pinValue?: string) => {
    const pinToCheck = pinValue || pin.join('')
    if (pinToCheck.length !== 6) {
      setError('Vui lòng nhập đủ 6 số')
      return
    }

    const isValid = onUnlock(pinToCheck)
    if (isValid) {
      setPin(['', '', '', '', '', ''])
      setError('')
    } else {
      setError('Mã PIN không đúng')
      setPin(['', '', '', '', '', ''])
      setTimeout(() => {
        inputRefs.current[0]?.focus()
      }, 100)
    }
  }

  if (!isOpen) return null

  const modalContent = (
    <div className="fixed inset-0 z-[10001] flex items-center justify-center p-4 pointer-events-none">
      <div className="relative bg-white rounded-2xl shadow-lg w-full max-w-md p-8 pointer-events-auto">
        <div className="space-y-6">
          <div className="flex flex-col items-center">
            <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
              <LockIcon size={32} className="text-primary" />
            </div>
            <h2 className="text-xl font-semibold text-text-primary mb-2">Nhập mã PIN</h2>
            <p className="text-sm text-text-secondary text-center">
              Nhập mã PIN để mở khóa
            </p>
          </div>

          <div className="flex justify-center gap-2">
            {pin.map((digit, index) => (
              <input
                key={index}
                ref={(el) => (inputRefs.current[index] = el)}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handlePinChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={index === 0 ? handlePaste : undefined}
                className="w-12 h-14 text-center text-xl font-semibold border-2 border-border-tertiary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-apple"
              />
            ))}
          </div>

          {error && (
            <p className="text-sm text-error text-center">{error}</p>
          )}

          <div className="flex justify-center">
            <Button
              variant="primary"
              onClick={() => handleSubmit()}
              className="w-full"
            >
              Mở khóa
            </Button>
          </div>
        </div>
      </div>
    </div>
  )

  return createPortal(modalContent, document.body)
}

export default PinLockModal
