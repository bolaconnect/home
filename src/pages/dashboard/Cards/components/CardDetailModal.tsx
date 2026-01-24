import React, { useState } from 'react'
import Modal from '../../../../components/ui/Modal'
import Button from '../../../../components/ui/Button'
import Badge from '../../../../components/ui/Badge'
import { EditIcon, TrashIcon, CopyIcon, EyeIcon } from '../../../../components/icons'
import { copyToClipboard } from '../../../../utils/copyToClipboard'

interface Card {
  id: string
  cardNumber: string
  expiryDate: string
  cvv: string
  cardholderName: string
  status: 'add' | 'payment'
  package?: string
  scheduledType?: 'date' | 'time'
  scheduledValue?: string
  note?: string
  address?: {
    line1?: string
    line2?: string
    city?: string
    state?: string
    country?: string
    zipCode?: string
  }
  phone?: string
  email?: string
}

interface CardDetailModalProps {
  isOpen: boolean
  onClose: () => void
  card: Card | null
  onEdit?: () => void
  onDelete?: () => void
}

const CardDetailModal: React.FC<CardDetailModalProps> = ({
  isOpen,
  onClose,
  card,
  onEdit,
  onDelete,
}) => {
  const [showSensitive, setShowSensitive] = useState(false)

  if (!card) return null

  const handleCopy = async (text: string, field: string) => {
    const success = await copyToClipboard(text)
    if (success) {
      // TODO: Show toast
      console.log(`Copied ${field}`)
    }
  }

  const formatCardNumber = (cardNumber: string): string => {
    return cardNumber.replace(/(.{4})/g, '$1 ').trim()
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
      title="Chi tiết thẻ"
      size="sm"
      footer={footer}
    >
      <div className="space-y-3 text-xs leading-tight">
        {/* Thông tin cơ bản */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Số thẻ
            </label>
            <div className="flex items-center gap-1">
              <span className="text-xs font-mono text-text-primary">
                {showSensitive ? formatCardNumber(card.cardNumber) : '**** **** **** ' + card.cardNumber.slice(-4)}
              </span>
              <button
                onClick={() => setShowSensitive(!showSensitive)}
                className="text-primary hover:text-primary-hover"
                title={showSensitive ? 'Ẩn' : 'Hiện'}
              >
                <EyeIcon size={14} />
              </button>
              <button
                onClick={() => handleCopy(card.cardNumber, 'Số thẻ')}
                className="text-text-secondary hover:text-primary"
                title="Copy"
              >
                <CopyIcon size={14} />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Hạn
            </label>
            <div className="flex items-center gap-1">
              <span className="text-xs font-mono text-text-primary">
                {showSensitive ? card.expiryDate : '••/••'}
              </span>
              <button
                onClick={() => handleCopy(card.expiryDate, 'Hạn')}
                className="text-text-secondary hover:text-primary"
                title="Copy"
              >
                <CopyIcon size={14} />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              CVV
            </label>
            <div className="flex items-center gap-1">
              <span className="text-xs font-mono text-text-primary">
                {showSensitive ? card.cvv : '•••'}
              </span>
              <button
                onClick={() => handleCopy(card.cvv, 'CVV')}
                className="text-text-secondary hover:text-primary"
                title="Copy"
              >
                <CopyIcon size={14} />
              </button>
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Tên chủ thẻ
            </label>
            <span className="text-xs text-text-primary">{card.cardholderName}</span>
          </div>
        </div>

        {/* Trạng thái và Gói */}
        <div className="grid grid-cols-2 gap-3">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Trạng thái
            </label>
            <div className="text-[11px]">
              {card.status === 'add' ? (
                <Badge variant="success">Add</Badge>
              ) : (
                <Badge variant="info">Thanh toán</Badge>
              )}
            </div>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Gói bắn được
            </label>
            <span className="text-xs text-text-primary">{card.package || '-'}</span>
          </div>
        </div>

        {/* Hẹn giờ */}
        {card.scheduledValue && (
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Hẹn giờ
            </label>
            <span className="text-xs text-text-primary">
              {card.scheduledType === 'date' ? 'Ngày' : 'Giờ'} {card.scheduledValue}
            </span>
          </div>
        )}

        {/* Địa chỉ */}
        {card.address && (
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Địa chỉ
            </label>
            <div className="text-xs text-text-primary space-y-0.5">
              {card.address.line1 && <p>{card.address.line1}</p>}
              {card.address.line2 && <p>{card.address.line2}</p>}
              <p>
                {[card.address.city, card.address.state, card.address.zipCode]
                  .filter(Boolean)
                  .join(', ')}
              </p>
              {card.address.country && <p>{card.address.country}</p>}
            </div>
          </div>
        )}

        {/* Liên hệ */}
        {(card.phone || card.email) && (
          <div className="grid grid-cols-2 gap-3">
            {card.phone && (
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
                  Số điện thoại
                </label>
                <span className="text-xs text-text-primary">{card.phone}</span>
              </div>
            )}
            {card.email && (
              <div>
                <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
                  Email
                </label>
                <span className="text-xs text-text-primary">{card.email}</span>
              </div>
            )}
          </div>
        )}

        {/* Ghi chú */}
        {card.note && (
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Ghi chú
            </label>
            <p className="text-xs text-text-primary whitespace-pre-wrap">{card.note}</p>
          </div>
        )}
      </div>
    </Modal>
  )
}

export default CardDetailModal
