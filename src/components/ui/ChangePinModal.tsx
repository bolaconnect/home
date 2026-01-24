import React, { useState, useRef, useEffect } from 'react'
import Modal from './Modal'
import Button from './Button'
import { LockIcon } from '../icons'

interface ChangePinModalProps {
  isOpen: boolean
  onClose: () => void
  onVerify: (pin: string) => boolean
  onChange: (newPin: string) => void
}

const ChangePinModal: React.FC<ChangePinModalProps> = ({
  isOpen,
  onClose,
  onVerify,
  onChange,
}) => {
  const [oldPin, setOldPin] = useState<string[]>(['', '', '', '', '', ''])
  const [newPin, setNewPin] = useState<string[]>(['', '', '', '', '', ''])
  const [confirmPin, setConfirmPin] = useState<string[]>(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [step, setStep] = useState<'old' | 'new' | 'confirm'>('old')
  const oldInputRefs = useRef<(HTMLInputElement | null)[]>([])
  const newInputRefs = useRef<(HTMLInputElement | null)[]>([])
  const confirmInputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (isOpen) {
      setOldPin(['', '', '', '', '', ''])
      setNewPin(['', '', '', '', '', ''])
      setConfirmPin(['', '', '', '', '', ''])
      setError('')
      setStep('old')
      setTimeout(() => {
        oldInputRefs.current[0]?.focus()
      }, 100)
    }
  }, [isOpen])

  const handlePinChange = (index: number, value: string, type: 'old' | 'new' | 'confirm') => {
    if (value.length > 1) return
    if (!/^\d*$/.test(value)) return

    if (type === 'old') {
      const newPin = [...oldPin]
      newPin[index] = value
      setOldPin(newPin)
      setError('')

      if (value && index < 5) {
        oldInputRefs.current[index + 1]?.focus()
      }

      if (newPin.every(digit => digit !== '') && newPin.join('').length === 6) {
        handleVerifyOldPin(newPin.join(''))
      }
    } else if (type === 'new') {
      const newPinArray = [...newPin]
      newPinArray[index] = value
      setNewPin(newPinArray)
      setError('')

      if (value && index < 5) {
        newInputRefs.current[index + 1]?.focus()
      }

      if (newPinArray.every(digit => digit !== '') && newPinArray.join('').length === 6) {
        setStep('confirm')
        setTimeout(() => {
          confirmInputRefs.current[0]?.focus()
        }, 100)
      }
    } else {
      const newPinArray = [...confirmPin]
      newPinArray[index] = value
      setConfirmPin(newPinArray)
      setError('')

      if (value && index < 5) {
        confirmInputRefs.current[index + 1]?.focus()
      }

      if (newPinArray.every(digit => digit !== '') && newPinArray.join('').length === 6) {
        handleConfirm()
      }
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>, type: 'old' | 'new' | 'confirm') => {
    if (e.key === 'Backspace') {
      if (type === 'old') {
        if (!oldPin[index] && index > 0) {
          oldInputRefs.current[index - 1]?.focus()
        }
      } else if (type === 'new') {
        if (!newPin[index] && index > 0) {
          newInputRefs.current[index - 1]?.focus()
        }
      } else {
        if (!confirmPin[index] && index > 0) {
          confirmInputRefs.current[index - 1]?.focus()
        }
      }
    }
  }

  const handleVerifyOldPin = (pinValue: string) => {
    const isValid = onVerify(pinValue)
    if (isValid) {
      setStep('new')
      setError('')
      setTimeout(() => {
        newInputRefs.current[0]?.focus()
      }, 100)
    } else {
      setError('Mã PIN cũ không đúng')
      setOldPin(['', '', '', '', '', ''])
      setTimeout(() => {
        oldInputRefs.current[0]?.focus()
      }, 100)
    }
  }

  const handleConfirm = () => {
    const newPinValue = newPin.join('')
    const confirmValue = confirmPin.join('')

    if (newPinValue.length !== 6) {
      setError('Vui lòng nhập đủ 6 số')
      return
    }

    if (confirmValue.length !== 6) {
      setError('Vui lòng xác nhận mã PIN')
      return
    }

    if (newPinValue !== confirmValue) {
      setError('Mã PIN xác nhận không khớp')
      setConfirmPin(['', '', '', '', '', ''])
      setTimeout(() => {
        confirmInputRefs.current[0]?.focus()
      }, 100)
      return
    }

    const oldPinValue = oldPin.join('')
    const success = onChange(oldPinValue, newPinValue)
    if (success) {
      setOldPin(['', '', '', '', '', ''])
      setNewPin(['', '', '', '', '', ''])
      setConfirmPin(['', '', '', '', '', ''])
      setError('')
      setStep('old')
      onClose()
    } else {
      setError('Không thể đổi mã PIN. Vui lòng thử lại.')
    }
  }

  const handleBack = () => {
    if (step === 'confirm') {
      setStep('new')
      setConfirmPin(['', '', '', '', '', ''])
      setError('')
      setTimeout(() => {
        newInputRefs.current[0]?.focus()
      }, 100)
    } else if (step === 'new') {
      setStep('old')
      setNewPin(['', '', '', '', '', ''])
      setError('')
      setTimeout(() => {
        oldInputRefs.current[0]?.focus()
      }, 100)
    }
  }

  const getTitle = () => {
    if (step === 'old') return 'Nhập mã PIN cũ'
    if (step === 'new') return 'Nhập mã PIN mới'
    return 'Xác nhận mã PIN mới'
  }

  const getDescription = () => {
    if (step === 'old') return 'Nhập mã PIN hiện tại để xác thực'
    if (step === 'new') return 'Nhập mã PIN mới gồm 6 số'
    return 'Nhập lại mã PIN mới để xác nhận'
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={getTitle()}
      size="sm"
    >
      <div className="space-y-6">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <LockIcon size={32} className="text-primary" />
          </div>
          <p className="text-sm text-text-secondary text-center">
            {getDescription()}
          </p>
        </div>

        <div className="flex justify-center gap-2">
          {(step === 'old' ? oldPin : step === 'new' ? newPin : confirmPin).map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                if (step === 'old') {
                  oldInputRefs.current[index] = el
                } else if (step === 'new') {
                  newInputRefs.current[index] = el
                } else {
                  confirmInputRefs.current[index] = el
                }
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handlePinChange(index, e.target.value, step)}
              onKeyDown={(e) => handleKeyDown(index, e, step)}
              className="w-12 h-14 text-center text-xl font-semibold border-2 border-border-tertiary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-apple"
            />
          ))}
        </div>

        {error && (
          <p className="text-sm text-error text-center">{error}</p>
        )}

        <div className="flex gap-2">
          {step !== 'old' && (
            <Button
              variant="secondary"
              onClick={handleBack}
              className="flex-1"
            >
              Quay lại
            </Button>
          )}
          <Button
            variant="primary"
            onClick={() => {
              if (step === 'old') {
                if (oldPin.join('').length === 6) {
                  handleVerifyOldPin(oldPin.join(''))
                } else {
                  setError('Vui lòng nhập đủ 6 số')
                }
              } else if (step === 'new') {
                if (newPin.join('').length === 6) {
                  setStep('confirm')
                  setTimeout(() => {
                    confirmInputRefs.current[0]?.focus()
                  }, 100)
                } else {
                  setError('Vui lòng nhập đủ 6 số')
                }
              } else {
                handleConfirm()
              }
            }}
            className={step !== 'old' ? 'flex-1' : 'w-full'}
          >
            {step === 'old' ? 'Xác thực' : step === 'new' ? 'Tiếp tục' : 'Xác nhận'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}

export default ChangePinModal
