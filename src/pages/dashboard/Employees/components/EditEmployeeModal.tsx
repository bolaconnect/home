import React, { useState, useEffect } from 'react'
import { useForm } from 'react-hook-form'
import Modal from '../../../../components/ui/Modal'
import Button from '../../../../components/ui/Button'
import Input from '../../../../components/ui/Input'
import { CopyIcon } from '../../../../components/icons'
import { validateUsername } from '../../../../utils/validation'
import { copyToClipboard } from '../../../../utils/copyToClipboard'
import { Employee } from '../../../../services/employeesService'

interface EditEmployeeModalProps {
  isOpen: boolean
  onClose: () => void
  employee: Employee | null
  onSubmit: (data: any) => void
  onResetCode: (id: string) => Promise<void>
}

interface FormData {
  username: string
  email: string
}

const EditEmployeeModal: React.FC<EditEmployeeModalProps> = ({
  isOpen,
  onClose,
  employee,
  onSubmit,
  onResetCode,
}) => {
  const [copied, setCopied] = useState(false)
  const [usernameError, setUsernameError] = useState<string | null>(null)
  const [resetCodeSuccess, setResetCodeSuccess] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormData>({
    defaultValues: {
      username: employee?.username || '',
      email: employee?.email || '',
    },
  })

  useEffect(() => {
    if (isOpen && employee) {
      reset({
        username: employee.username,
        email: employee.email || '',
      })
      setCopied(false)
      setUsernameError(null)
      setResetCodeSuccess(false)
    }
  }, [isOpen, employee, reset])

  const handleCopyCode = async (code: string) => {
    const success = await copyToClipboard(code)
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
      id: employee?.id,
      username: data.username,
      email: data.email || undefined,
    })
    onClose()
  }

  const handleResetCode = async () => {
    if (employee) {
      try {
        await onResetCode(employee.id)
        setResetCodeSuccess(true)
      } catch (error) {
        // Error handled in parent
      }
    }
  }

  const handleClose = () => {
    reset()
    setUsernameError(null)
    setResetCodeSuccess(false)
    onClose()
  }

  const footer = (
    <div className="flex items-center justify-end gap-3">
      <Button variant="secondary" onClick={handleClose}>
        Hủy
      </Button>
      <Button variant="primary" onClick={handleSubmit(handleFormSubmit)}>
        Lưu thay đổi
      </Button>
    </div>
  )

  if (!employee) return null

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Chỉnh sửa nhân viên"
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
          <div className="flex items-center justify-between mb-2">
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary">
              Mã truy cập
            </label>
            <Button
              type="button"
              variant="secondary"
              size="sm"
              onClick={handleResetCode}
            >
              Đặt lại mã
            </Button>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex-1 px-4 py-3 bg-background-secondary border border-border-tertiary rounded-md">
              <span className="text-base font-mono text-text-primary tracking-wider">
                {employee.code || 'Chưa có mã'}
              </span>
            </div>
            {employee.code && (
              <button
                type="button"
                onClick={() => handleCopyCode(employee.code || '')}
                className="px-4 py-3 bg-background-tertiary hover:bg-background-secondary rounded-md transition-colors text-text-secondary hover:text-text-primary"
                title="Copy mã"
              >
                <CopyIcon size={20} />
              </button>
            )}
          </div>
          {copied && (
            <p className="mt-2 text-xs text-success">Đã copy mã vào clipboard!</p>
          )}
          {resetCodeSuccess && (
            <p className="mt-2 text-xs text-success">
              Mã mới đã được tạo. Vui lòng reload trang để xem mã mới.
            </p>
          )}
          <p className="mt-2 text-xs text-text-secondary">
            Mã sẽ tự động thay đổi sau mỗi lần đăng nhập thành công.
          </p>
        </div>
      </form>
    </Modal>
  )
}

export default EditEmployeeModal
