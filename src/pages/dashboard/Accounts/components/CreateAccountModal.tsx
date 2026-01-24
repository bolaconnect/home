import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import Modal from '../../../../components/ui/Modal'
import Button from '../../../../components/ui/Button'
import Input from '../../../../components/ui/Input'
import Radio from '../../../../components/ui/Radio'
import { CopyIcon } from '../../../../components/icons'
import { validateEmail, validatePassword, validateUsername } from '../../../../utils/validation'
import { generateCode } from '../../../../utils/generateCode'

interface CreateAccountModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
}

interface FormData {
  accountType: 'manager' | 'employee'
  email: string
  password: string
  confirmPassword: string
  username: string
}

const CreateAccountModal: React.FC<CreateAccountModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [generatedCode, setGeneratedCode] = useState('')
  const [copied, setCopied] = useState(false)
  const [emailError, setEmailError] = useState<string | null>(null)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [confirmPasswordError, setConfirmPasswordError] = useState<string | null>(null)
  const [usernameError, setUsernameError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    watch,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      accountType: 'manager',
    },
  })

  const accountType = watch('accountType')

  useEffect(() => {
    if (accountType === 'employee' && isOpen) {
      const code = generateCode()
      setGeneratedCode(code)
    } else {
      setGeneratedCode('')
    }
  }, [accountType, isOpen])

  useEffect(() => {
    if (!isOpen) {
      reset()
      setGeneratedCode('')
      setCopied(false)
      setEmailError(null)
      setPasswordError(null)
      setConfirmPasswordError(null)
      setUsernameError(null)
    }
  }, [isOpen, reset])

  const handleCopyCode = async () => {
    if (generatedCode) {
      await navigator.clipboard.writeText(generatedCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (accountType === 'manager') {
      const error = validateEmail(value)
      setEmailError(error)
    }
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (accountType === 'manager') {
      const error = validatePassword(value)
      setPasswordError(error)
      const confirmPassword = watch('confirmPassword')
      if (confirmPassword && value !== confirmPassword) {
        setConfirmPasswordError('Mật khẩu không khớp')
      } else {
        setConfirmPasswordError(null)
      }
    }
  }

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const password = watch('password')
    if (value !== password) {
      setConfirmPasswordError('Mật khẩu không khớp')
    } else {
      setConfirmPasswordError(null)
    }
  }

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (accountType === 'employee') {
      const error = validateUsername(value)
      setUsernameError(error)
    }
  }

  const onFormSubmit = (data: FormData) => {
    if (accountType === 'manager') {
      const emailErr = validateEmail(data.email)
      const passwordErr = validatePassword(data.password)
      if (data.password !== data.confirmPassword) {
        setConfirmPasswordError('Mật khẩu không khớp')
        return
      }
      if (emailErr || passwordErr) {
        setEmailError(emailErr)
        setPasswordError(passwordErr)
        return
      }
    } else {
      const usernameErr = validateUsername(data.username)
      if (usernameErr) {
        setUsernameError(usernameErr)
        return
      }
    }

    onSubmit({
      ...data,
      code: accountType === 'employee' ? generatedCode : undefined,
    })
    onClose()
  }

  const footer = (
    <div className="flex items-center justify-end gap-3">
      <Button variant="secondary" onClick={onClose}>
        Hủy
      </Button>
      <Button variant="primary" onClick={handleSubmit(onFormSubmit)}>
        Tạo
      </Button>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Tạo tài khoản"
      size="md"
      footer={footer}
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        {/* Account Type */}
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-3">
            Loại tài khoản
          </label>
          <div className="flex gap-6">
            <Radio
              label="Quản lý"
              value="manager"
              {...register('accountType')}
            />
            <Radio
              label="Nhân viên"
              value="employee"
              {...register('accountType')}
            />
          </div>
        </div>

        {/* Manager Fields */}
        {accountType === 'manager' && (
          <>
            <div>
              <Input
                label="Email"
                type="email"
                placeholder="name@example.com"
                required
                error={emailError || errors.email?.message}
                {...register('email', {
                  required: 'Email là bắt buộc',
                  onChange: handleEmailChange,
                })}
              />
            </div>
            <div>
              <Input
                label="Mật khẩu"
                type="password"
                placeholder="Nhập mật khẩu"
                required
                showPasswordToggle
                error={passwordError || errors.password?.message}
                {...register('password', {
                  required: 'Mật khẩu là bắt buộc',
                  onChange: handlePasswordChange,
                })}
              />
            </div>
            <div>
              <Input
                label="Xác nhận mật khẩu"
                type="password"
                placeholder="Nhập lại mật khẩu"
                required
                showPasswordToggle
                error={confirmPasswordError || errors.confirmPassword?.message}
                {...register('confirmPassword', {
                  required: 'Xác nhận mật khẩu là bắt buộc',
                  onChange: handleConfirmPasswordChange,
                })}
              />
            </div>
          </>
        )}

        {/* Employee Fields */}
        {accountType === 'employee' && (
          <>
            <div>
              <Input
                label="Tên đăng nhập"
                type="text"
                placeholder="Tên đăng nhập"
                required
                error={usernameError || errors.username?.message}
                {...register('username', {
                  required: 'Tên đăng nhập là bắt buộc',
                  onChange: handleUsernameChange,
                })}
              />
            </div>
            <div>
              <Input
                label="Email"
                type="email"
                placeholder="email@example.com (tùy chọn)"
                {...register('email')}
              />
            </div>
            <div>
              <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
                Mã truy cập
              </label>
              <div className="flex items-center gap-2">
                <div className="flex-1 px-4 py-3 bg-background-secondary border border-border-tertiary rounded-md">
                  <p className="text-base font-mono tracking-[2px] uppercase text-text-primary">
                    {generatedCode}
                  </p>
                </div>
                <Button
                  type="button"
                  variant="secondary"
                  onClick={handleCopyCode}
                  className="whitespace-nowrap"
                >
                  <CopyIcon size={16} className="mr-2" />
                  {copied ? 'Đã copy' : 'Copy'}
                </Button>
              </div>
              <p className="mt-2 text-xs text-text-secondary">
                Mã này sẽ được sử dụng để đăng nhập. Vui lòng lưu lại.
              </p>
            </div>
          </>
        )}
      </form>
    </Modal>
  )
}

export default CreateAccountModal
