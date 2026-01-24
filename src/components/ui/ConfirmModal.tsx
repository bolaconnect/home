import React from 'react'
import Modal from './Modal'
import Button from './Button'
import { AlertTriangleIcon } from '../icons'

interface ConfirmModalProps {
  isOpen: boolean
  onClose: () => void
  onConfirm: () => void
  title?: string
  message: string
  confirmText?: string
  cancelText?: string
  variant?: 'danger' | 'warning' | 'info'
  isLoading?: boolean
}

const ConfirmModal: React.FC<ConfirmModalProps> = ({
  isOpen,
  onClose,
  onConfirm,
  title = 'Xác nhận',
  message,
  confirmText = 'Xác nhận',
  cancelText = 'Hủy',
  variant = 'warning',
  isLoading = false,
}) => {
  const handleConfirm = () => {
    onConfirm()
  }

  const variantStyles = {
    danger: {
      icon: 'text-error',
      button: 'bg-error hover:bg-error/90 text-white',
    },
    warning: {
      icon: 'text-warning',
      button: 'bg-warning hover:bg-warning/90 text-white',
    },
    info: {
      icon: 'text-primary',
      button: 'bg-primary hover:bg-primary/90 text-white',
    },
  }

  const footer = (
    <div className="flex items-center justify-end gap-3">
      <Button
        variant="secondary"
        onClick={onClose}
        disabled={isLoading}
      >
        {cancelText}
      </Button>
      <Button
        variant={variant === 'danger' ? 'danger' : 'primary'}
        onClick={handleConfirm}
        disabled={isLoading}
        className={variantStyles[variant].button}
      >
        {isLoading ? 'Đang xử lý...' : confirmText}
      </Button>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="sm"
      footer={footer}
    >
      <div className="flex items-start gap-4">
        <div className={`flex-shrink-0 ${variantStyles[variant].icon}`}>
          <AlertTriangleIcon size={24} />
        </div>
        <div className="flex-1">
          <p className="text-sm text-text-primary leading-relaxed">{message}</p>
        </div>
      </div>
    </Modal>
  )
}

export default ConfirmModal
