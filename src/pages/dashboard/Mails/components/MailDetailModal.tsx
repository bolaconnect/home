import React, { useState } from 'react'
import Modal from '../../../../components/ui/Modal'
import Button from '../../../../components/ui/Button'
import Badge from '../../../../components/ui/Badge'
import TwoFactorCode from '../../../../components/ui/TwoFactorCode'
import { EditIcon, TrashIcon, CopyIcon, EyeIcon } from '../../../../components/icons'
import { copyToClipboard } from '../../../../utils/copyToClipboard'

interface Mail {
  id: string
  email: string
  password: string
  twoFactorSecret?: string
  recoveryEmail?: string
  package?: string
  status: 'active' | 'inactive' | 'suspended'
  scheduledType?: 'date' | 'time'
  scheduledValue?: string
  note?: string
}

interface MailDetailModalProps {
  isOpen: boolean
  onClose: () => void
  mail: Mail | null
  onEdit?: () => void
  onDelete?: () => void
}

const MailDetailModal: React.FC<MailDetailModalProps> = ({
  isOpen,
  onClose,
  mail,
  onEdit,
  onDelete,
}) => {
  const [showPassword, setShowPassword] = useState(false)

  if (!mail) return null

  const handleCopy = async (text: string, field: string) => {
    const success = await copyToClipboard(text)
    if (success) {
      // TODO: Show toast
      console.log(`Copied ${field}`)
    }
  }

  const footer = (
    <div className="flex items-center justify-between">
      <Button variant="danger" onClick={onDelete}>
        <TrashIcon size={16} className="mr-2" />
        Xóa
      </Button>
      <div className="flex items-center gap-3">
        <Button variant="secondary" onClick={onClose}>
          Đóng
        </Button>
        <Button variant="primary" onClick={onEdit}>
          <EditIcon size={16} className="mr-2" />
          Chỉnh sửa
        </Button>
      </div>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Chi tiết mail"
      size="sm"
      footer={footer}
    >
      <div className="space-y-3 text-xs leading-tight">
        {/* Thông tin cơ bản */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Email
            </label>
            <div className="flex items-center gap-1">
              <span className="text-xs text-primary font-medium">{mail.email}</span>
              <button
                onClick={() => handleCopy(mail.email, 'Email')}
                className="text-text-secondary hover:text-primary"
                title="Copy"
              >
                <CopyIcon size={14} />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Mật khẩu
            </label>
            <div className="flex items-center gap-1">
              <span className="text-xs font-mono text-text-primary">
                {showPassword ? mail.password : '•'.repeat(mail.password.length)}
              </span>
              <button
                onClick={() => setShowPassword(!showPassword)}
                className="text-primary hover:text-primary-hover"
                title={showPassword ? 'Ẩn' : 'Hiện'}
              >
                <EyeIcon size={14} />
              </button>
              <button
                onClick={() => handleCopy(mail.password, 'Mật khẩu')}
                className="text-text-secondary hover:text-primary"
                title="Copy"
              >
                <CopyIcon size={14} />
              </button>
            </div>
          </div>
        </div>

        {/* 2FA */}
        {mail.twoFactorSecret && (
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-1.5">
              Mã 2FA
            </label>
            <TwoFactorCode
              secret={mail.twoFactorSecret}
              onCopy={(code) => handleCopy(code, 'Mã 2FA')}
            />
            <div className="mt-1.5 flex items-center gap-1">
              <span className="text-[10px] text-text-secondary">Secret:</span>
              <span className="text-[10px] font-mono text-text-primary">{mail.twoFactorSecret}</span>
              <button
                onClick={() => handleCopy(mail.twoFactorSecret || '', '2FA Secret')}
                className="text-text-secondary hover:text-primary"
                title="Copy Secret"
              >
                <CopyIcon size={12} />
              </button>
            </div>
          </div>
        )}

        {/* Trạng thái và Gói */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Trạng thái
            </label>
            {mail.status === 'active' ? (
              <Badge variant="success" dot>Active</Badge>
            ) : mail.status === 'suspended' ? (
              <Badge variant="error" dot>Suspended</Badge>
            ) : (
              <Badge variant="default" dot>Inactive</Badge>
            )}
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Gói bắn
            </label>
            <span className="text-xs text-text-primary">{mail.package || '-'}</span>
          </div>
        </div>

        {/* Hẹn giờ */}
        {mail.scheduledValue && (
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Hẹn giờ
            </label>
            <span className="text-xs text-text-primary">
              {mail.scheduledType === 'date' ? 'Ngày' : 'Giờ'} {mail.scheduledValue}
            </span>
          </div>
        )}

        {/* Mail khôi phục */}
        {mail.recoveryEmail && (
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Mail khôi phục
            </label>
            <div className="flex items-center gap-1">
              <span className="text-xs text-text-primary">{mail.recoveryEmail}</span>
              <button
                onClick={() => handleCopy(mail.recoveryEmail || '', 'Mail khôi phục')}
                className="text-text-secondary hover:text-primary"
                title="Copy"
              >
                <CopyIcon size={14} />
              </button>
            </div>
          </div>
        )}

        {/* Ghi chú */}
        {mail.note && (
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Ghi chú
            </label>
            <p className="text-xs text-text-primary whitespace-pre-wrap">{mail.note}</p>
          </div>
        )}
      </div>
    </Modal>
  )
}

export default MailDetailModal
