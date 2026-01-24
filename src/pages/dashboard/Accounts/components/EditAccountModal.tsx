import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import Modal from '../../../../components/ui/Modal'
import Button from '../../../../components/ui/Button'
import Input from '../../../../components/ui/Input'
import { CopyIcon, RefreshIcon } from '../../../../components/icons'
import { validateEmail, validatePassword, validateUsername } from '../../../../utils/validation'
import { generateCode } from '../../../../utils/generateCode'

interface Account {
  id: string
  username: string
  email?: string
  role: 'manager' | 'employee'
  status: 'active' | 'inactive'
}

interface EditAccountModalProps {
  isOpen: boolean
  onClose: () => void
  account: Account | null
  onSubmit: (data: any) => void
  onResetPassword?: (accountId: string) => void
}

interface FormData {
  email: string
  username: string
  password?: string
  confirmPassword?: string
}

const EditAccountModal: React.FC<EditAccountModalProps> = ({
  isOpen,
  onClose,
  account,
  onSubmit,
  onResetPassword,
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
  } = useForm<FormData>()

  useEffect(() => {
    if (account && isOpen) {
      reset({
        email: account.email || '',
        username: account.username || '',
      })
      setGeneratedCode('')
      setCopied(false)
    }
  }, [account, isOpen, reset])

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

  const handleRegenerateCode = () => {
    const code = generateCode()
    setGeneratedCode(code)
    setCopied(false)
  }

  const handleCopyCode = async () => {
    if (generatedCode) {
      await navigator.clipboard.writeText(generatedCode)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (account?.role === 'manager') {
      const error = validateEmail(value)
      setEmailError(error)
    }
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value) {
      const error = validatePassword(value)
      setPasswordError(error)
      const confirmPassword = watch('confirmPassword')
      if (confirmPassword && value !== confirmPassword) {
        setConfirmPasswordError('Mật khẩu không khớp')
      } else {
        setConfirmPasswordError(null)
      }
    } else {
      setPasswordError(null)
    }
  }

  const handleConfirmPasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const password = watch('password')
    if (value && password && value !== password) {
      setConfirmPasswordError('Mật khẩu không khớp')
    } else {
      setConfirmPasswordError(null)
    }
  }

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (account?.role === 'employee') {
      const error = validateUsername(value)
      setUsernameError(error)
    }
  }

  const onFormSubmit = (data: FormData) => {
    if (account?.role === 'manager') {
      if (data.email) {
        const emailErr = validateEmail(data.email)
        if (emailErr) {
          setEmailError(emailErr)
          return
        }
      }
      if (data.password) {
        const passwordErr = validatePassword(data.password)
        if (data.password !== data.confirmPassword) {
          setConfirmPasswordError('Mật khẩu không khớp')
          return
        }
        if (passwordErr) {
          setPasswordError(passwordErr)
          return
        }
      }
    } else {
      if (data.username) {
        const usernameErr = validateUsername(data.username)
        if (usernameErr) {
          setUsernameError(usernameErr)
          return
        }
      }
    }

    onSubmit({
      ...data,
      id: account?.id,
      code: generatedCode || undefined,
    })
    onClose()
  }

  const footer = (
    <div className="flex items-center justify-between">
      <div>
        {account?.role === 'manager' && onResetPassword && (
          <Button
            variant="text"
            onClick={() => {
              if (account) {
                onResetPassword(account.id)
              }
            }}
          >
            Đặt lại mật khẩu
          </Button>
        )}
      </div>
      <div className="flex items-center gap-3">
        <Button variant="secondary" onClick={onClose}>
          Hủy
        </Button>
        <Button variant="primary" onClick={handleSubmit(onFormSubmit)}>
          Lưu
        </Button>
      </div>
    </div>
  )

  if (!account) return null

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Chỉnh sửa tài khoản"
      size="md"
      footer={footer}
    >
      <form onSubmit={handleSubmit(onFormSubmit)} className="space-y-6">
        {account.role === 'manager' ? (
          <>
            <div>
              <Input
                label="Email"
                type="email"
                placeholder="name@example.com"
                error={emailError || errors.email?.message}
                {...register('email', {
                  onChange: handleEmailChange,
                })}
              />
            </div>
            <div>
              <Input
                label="Mật khẩu mới (để trống nếu không đổi)"
                type="password"
                placeholder="Nhập mật khẩu mới"
                showPasswordToggle
                error={passwordError || errors.password?.message}
                {...register('password', {
                  onChange: handlePasswordChange,
                })}
              />
            </div>
            {watch('password') && (
              <div>
                <Input
                  label="Xác nhận mật khẩu mới"
                  type="password"
                  placeholder="Nhập lại mật khẩu mới"
                  showPasswordToggle
                  error={confirmPasswordError || errors.confirmPassword?.message}
                  {...register('confirmPassword', {
                    onChange: handleConfirmPasswordChange,
                  })}
                />
              </div>
            )}
          </>
        ) : (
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
              <div className="flex items-center justify-between mb-2">
                <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary">
                  Mã truy cập mới
                </label>
                <Button
                  type="button"
                  variant="text"
                  size="sm"
                  onClick={handleRegenerateCode}
                >
                  <RefreshIcon size={16} className="mr-2" />
                  Tạo mã mới
                </Button>
              </div>
              {generatedCode && (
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
              )}
              <p className="mt-2 text-xs text-text-secondary">
                Mã mới sẽ thay thế mã cũ. Vui lòng lưu lại.
              </p>
            </div>
          </>
        )}
      </form>
    </Modal>
  )
}

export default EditAccountModal
