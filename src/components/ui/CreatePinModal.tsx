import React, { useState, useRef, useEffect } from 'react'
import Modal from './Modal'
import Button from './Button'
import { LockIcon } from '../icons'

interface CreatePinModalProps {
  isOpen: boolean
  onClose: () => void
  onCreate: (pin: string) => void
}

const CreatePinModal: React.FC<CreatePinModalProps> = ({
  isOpen,
  onClose,
  onCreate,
}) => {
  const [pin, setPin] = useState<string[]>(['', '', '', '', '', ''])
  const [confirmPin, setConfirmPin] = useState<string[]>(['', '', '', '', '', ''])
  const [error, setError] = useState('')
  const [step, setStep] = useState<'create' | 'confirm'>('create')
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])
  const confirmInputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (isOpen) {
      setPin(['', '', '', '', '', ''])
      setConfirmPin(['', '', '', '', '', ''])
      setError('')
      setStep('create')
      setTimeout(() => {
        inputRefs.current[0]?.focus()
      }, 100)
    }
  }, [isOpen])

  const handlePinChange = (index: number, value: string, isConfirm = false) => {
    if (value.length > 1) return
    if (!/^\d*$/.test(value)) return

    if (isConfirm) {
      const newPin = [...confirmPin]
      newPin[index] = value
      setConfirmPin(newPin)
      setError('')

      if (value && index < 5) {
        confirmInputRefs.current[index + 1]?.focus()
      }

      if (newPin.every(digit => digit !== '') && newPin.join('').length === 6) {
        handleConfirm()
      }
    } else {
      const newPin = [...pin]
      newPin[index] = value
      setPin(newPin)
      setError('')

      if (value && index < 5) {
        inputRefs.current[index + 1]?.focus()
      }

      if (newPin.every(digit => digit !== '') && newPin.join('').length === 6) {
        setStep('confirm')
        setTimeout(() => {
          confirmInputRefs.current[0]?.focus()
        }, 100)
      }
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>, isConfirm = false) => {
    if (e.key === 'Backspace') {
      if (isConfirm) {
        if (!confirmPin[index] && index > 0) {
          confirmInputRefs.current[index - 1]?.focus()
        }
      } else {
        if (!pin[index] && index > 0) {
          inputRefs.current[index - 1]?.focus()
        }
      }
    }
  }

  const handlePaste = (e: React.ClipboardEvent, isConfirm = false) => {
    e.preventDefault()
    const pastedData = e.clipboardData.getData('text').slice(0, 6)
    if (!/^\d+$/.test(pastedData)) return

    if (isConfirm) {
      const newPin = pastedData.split('').concat(Array(6 - pastedData.length).fill(''))
      setConfirmPin(newPin)
      setError('')

      if (pastedData.length === 6) {
        handleConfirm()
      } else {
        confirmInputRefs.current[pastedData.length]?.focus()
      }
    } else {
      const newPin = pastedData.split('').concat(Array(6 - pastedData.length).fill(''))
      setPin(newPin)
      setError('')

      if (pastedData.length === 6) {
        setStep('confirm')
        setTimeout(() => {
          confirmInputRefs.current[0]?.focus()
        }, 100)
      } else {
        inputRefs.current[pastedData.length]?.focus()
      }
    }
  }

  const handleConfirm = () => {
    const pinValue = pin.join('')
    const confirmValue = confirmPin.join('')

    if (pinValue.length !== 6) {
      setError('Vui lòng nhập đủ 6 số')
      return
    }

    if (confirmValue.length !== 6) {
      setError('Vui lòng xác nhận mã PIN')
      return
    }

    if (pinValue !== confirmValue) {
      setError('Mã PIN xác nhận không khớp')
      setConfirmPin(['', '', '', '', '', ''])
      setTimeout(() => {
        confirmInputRefs.current[0]?.focus()
      }, 100)
      return
    }

    onCreate(pinValue)
    setPin(['', '', '', '', '', ''])
    setConfirmPin(['', '', '', '', '', ''])
    setError('')
    setStep('create')
    onClose()
  }

  const handleBack = () => {
    setStep('create')
    setConfirmPin(['', '', '', '', '', ''])
    setError('')
    setTimeout(() => {
      inputRefs.current[0]?.focus()
    }, 100)
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={step === 'create' ? 'Tạo mã PIN' : 'Xác nhận mã PIN'}
      size="sm"
    >
      <div className="space-y-6">
        <div className="flex flex-col items-center">
          <div className="w-16 h-16 rounded-full bg-primary/10 flex items-center justify-center mb-4">
            <LockIcon size={32} className="text-primary" />
          </div>
          <p className="text-sm text-text-secondary text-center">
            {step === 'create'
              ? 'Nhập mã PIN gồm 6 số để bảo vệ ứng dụng'
              : 'Nhập lại mã PIN để xác nhận'}
          </p>
        </div>

        <div className="flex justify-center gap-2">
          {(step === 'create' ? pin : confirmPin).map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                if (step === 'create') {
                  inputRefs.current[index] = el
                } else {
                  confirmInputRefs.current[index] = el
                }
              }}
              type="text"
              inputMode="numeric"
              maxLength={1}
              value={digit}
              onChange={(e) => handlePinChange(index, e.target.value, step === 'confirm')}
              onKeyDown={(e) => handleKeyDown(index, e, step === 'confirm')}
              onPaste={index === 0 ? (e) => handlePaste(e, step === 'confirm') : undefined}
              className="w-12 h-14 text-center text-xl font-semibold border-2 border-border-tertiary rounded-lg focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-apple"
            />
          ))}
        </div>

        {error && (
          <p className="text-sm text-error text-center">{error}</p>
        )}

        <div className="flex gap-2">
          {step === 'confirm' && (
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
            onClick={step === 'create' ? () => {
              if (pin.join('').length === 6) {
                setStep('confirm')
                setTimeout(() => {
                  confirmInputRefs.current[0]?.focus()
                }, 100)
              } else {
                setError('Vui lòng nhập đủ 6 số')
              }
            } : handleConfirm}
            className={step === 'confirm' ? 'flex-1' : 'w-full'}
          >
            {step === 'create' ? 'Tiếp tục' : 'Xác nhận'}
          </Button>
        </div>
      </div>
    </Modal>
  )
}

export default CreatePinModal
