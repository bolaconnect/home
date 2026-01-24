import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import Modal from '../../../../components/ui/Modal'
import Button from '../../../../components/ui/Button'
import Input from '../../../../components/ui/Input'
import { CopyIcon } from '../../../../components/icons'
import { validateUsername } from '../../../../utils/validation'
import { generateCode } from '../../../../utils/generateCode'
import { copyToClipboard } from '../../../../utils/copyToClipboard'

interface CreateEmployeeModalProps {
  isOpen: boolean
  onClose: () => void
  onSubmit: (data: any) => void
}

interface FormData {
  username: string
  email: string
}

const CreateEmployeeModal: React.FC<CreateEmployeeModalProps> = ({
  isOpen,
  onClose,
  onSubmit,
}) => {
  const [generatedCode, setGeneratedCode] = useState('')
  const [copied, setCopied] = useState(false)
  const [usernameError, setUsernameError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    reset,
    watch,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      username: '',
      email: '',
    },
  })

  useEffect(() => {
    if (isOpen) {
      const code = generateCode()
      setGeneratedCode(code)
      setCopied(false)
      reset()
    }
  }, [isOpen, reset])

  const handleCopyCode = async () => {
    const success = await copyToClipboard(generatedCode)
    if (success) {
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleFormSubmit = (data: FormData) => {
    const usernameErr = validateUsername(data.username)
    if (usernameErr) {
      setUsernameError(usernameErr)
      return
    }

    onSubmit({
      username: data.username,
      email: data.email || undefined,
      code: generatedCode,
    })
    onClose()
  }

  const handleClose = () => {
    reset()
    setUsernameError(null)
    onClose()
  }

  const footer = (
    <div className="flex items-center justify-end gap-3">
      <Button variant="secondary" onClick={handleClose}>
        Hủy
      </Button>
      <Button variant="primary" onClick={handleSubmit(handleFormSubmit)}>
        Tạo nhân viên
      </Button>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Thêm nhân viên"
      size="md"
      footer={footer}
    >
      <form onSubmit={handleSubmit(handleFormSubmit)} className="space-y-6">
        <Input
          label="Username"
          required
          {...register('username', { required: 'Username là bắt buộc' })}
          error={usernameError || errors.username?.message}
          placeholder="Nhập username"
          onChange={(e) => {
            const error = validateUsername(e.target.value)
            setUsernameError(error)
            register('username').onChange(e)
          }}
        />

        <Input
          label="Email (tùy chọn)"
          type="email"
          {...register('email')}
          placeholder="Nhập email"
        />

        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
            Mã truy cập (16 ký tự)
          </label>
          <div className="flex items-center gap-2">
            <div className="flex-1 px-4 py-3 bg-background-secondary border border-border-tertiary rounded-md">
              <span className="text-base font-mono text-text-primary tracking-wider">
                {generatedCode}
              </span>
            </div>
            <button
              type="button"
              onClick={handleCopyCode}
              className="px-4 py-3 bg-background-tertiary hover:bg-background-secondary rounded-md transition-colors text-text-secondary hover:text-text-primary"
              title="Copy mã"
            >
              <CopyIcon size={20} />
            </button>
          </div>
          {copied && (
            <p className="mt-2 text-xs text-success">Đã copy mã vào clipboard!</p>
          )}
          <p className="mt-2 text-xs text-text-secondary">
            Mã này sẽ được dùng để đăng nhập. Hãy lưu lại cẩn thận.
          </p>
        </div>
      </form>
    </Modal>
  )
}

export default CreateEmployeeModal
