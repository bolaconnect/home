import React, { useState } from 'react'
import Modal from '../../../../components/ui/Modal'
import Button from '../../../../components/ui/Button'

interface BulkAddCardModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (cards: Array<{
    cardNumber: string
    expiryDate: string
    cvv: string
    cardholderName: string
    status: 'add' | 'payment'
    package?: string
    scheduledType?: 'date' | 'time'
    scheduledValue?: string
    note?: string
  }>) => void
}

const BulkAddCardModal: React.FC<BulkAddCardModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [text, setText] = useState('')
  const [preview, setPreview] = useState<Array<{
    cardNumber: string
    expiryDate: string
    cvv: string
    cardholderName: string
    status: 'add' | 'payment'
    package?: string
  }>>([])

  const parseCardLine = (line: string): {
    cardNumber: string
    expiryDate: string
    cvv: string
    cardholderName: string
    status: 'add' | 'payment'
    package?: string
    scheduledType?: 'date' | 'time'
    scheduledValue?: string
    note?: string
  } | null => {
    const trimmed = line.trim()
    if (!trimmed) return null

    // Format: số thẻ|hạn|cvv|tên chủ thẻ|gói|trạng thái|hẹn giờ|ghi chú
    const parts = trimmed.split('|').map(p => p.trim())
    
    if (parts.length < 4) return null

    const cardNumber = parts[0].replace(/\s/g, '')
    const expiryDate = parts[1] || ''
    const cvv = parts[2] || ''
    const cardholderName = parts[3] || ''
    const packageValue = parts[4] || undefined
    const statusText = parts[5]?.toLowerCase() || 'add'
    const scheduledValue = parts[6] || undefined
    const note = parts[7] || undefined

    let status: 'add' | 'payment' = 'add'
    if (statusText.includes('thanh toán') || statusText.includes('payment')) {
      status = 'payment'
    }

    let scheduledType: 'date' | 'time' | undefined = undefined
    if (scheduledValue) {
      scheduledType = scheduledValue.includes(':') ? 'time' : 'date'
    }

    return {
      cardNumber,
      expiryDate,
      cvv,
      cardholderName,
      status,
      package: packageValue,
      scheduledType,
      scheduledValue,
      note,
    }
  }

  const handleTextChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value
    setText(value)

    // Parse preview
    const lines = value.split('\n').filter(line => line.trim())
    const parsed = lines
      .map(parseCardLine)
      .filter((card): card is NonNullable<typeof card> => card !== null)
      .slice(0, 10) // Preview tối đa 10 dòng

    setPreview(parsed)
  }

  const handleSubmit = () => {
    const lines = text.split('\n').filter(line => line.trim())
    const cards = lines
      .map(parseCardLine)
      .filter((card): card is NonNullable<typeof card> => card !== null)

    if (cards.length === 0) {
      alert('Không có dữ liệu hợp lệ để thêm')
      return
    }

    onAdd(cards)
    handleClose()
  }

  const handleClose = () => {
    setText('')
    setPreview([])
    onClose()
  }

  const footer = (
    <div className="flex items-center justify-between">
      <div className="text-sm text-text-secondary">
        {preview.length > 0 && (
          <span>Đã nhận diện {preview.length} thẻ{preview.length >= 10 ? '+' : ''}</span>
        )}
      </div>
      <div className="flex items-center gap-3">
        <Button variant="secondary" onClick={handleClose}>
          Hủy
        </Button>
        <Button variant="primary" onClick={handleSubmit} disabled={preview.length === 0}>
          Thêm {preview.length > 0 ? `${preview.length} thẻ` : ''}
        </Button>
      </div>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Thêm thẻ nhanh (Paste nhiều dòng)"
      size="md"
      footer={footer}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
            Dán dữ liệu (Format: số thẻ|hạn|cvv|tên chủ thẻ|gói|trạng thái|hẹn giờ|ghi chú)
          </label>
          <textarea
            value={text}
            onChange={handleTextChange}
            placeholder="4111111111111234|12/25|123|Nguyễn Văn A|Premium|Add|Ngày 2024-12-31|Ghi chú&#10;4111111111115678|01/26|456|Trần Thị B|Standard|Thanh toán||"
            className="w-full h-48 px-4 py-3 bg-white border border-border-light rounded-md text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-apple font-mono resize-none"
          />
          <p className="mt-2 text-xs text-text-secondary">
            Mỗi dòng là một thẻ, các trường cách nhau bằng dấu |
          </p>
        </div>

        {preview.length > 0 && (
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Xem trước ({preview.length} thẻ)
            </label>
            <div className="max-h-48 overflow-y-auto border border-border-tertiary rounded-md bg-background-secondary">
              <div className="divide-y divide-border-tertiary">
                {preview.map((card, index) => (
                  <div key={index} className="px-4 py-2 text-xs">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-text-primary">
                        {card.cardNumber.slice(0, 4)} **** **** {card.cardNumber.slice(-4)}
                      </span>
                      <span className="text-text-secondary">{card.expiryDate}</span>
                      <span className="text-text-secondary">{card.cardholderName}</span>
                      <span className="text-text-secondary">{card.package || '-'}</span>
                      <span className={card.status === 'add' ? 'text-success' : 'text-info'}>
                        {card.status === 'add' ? 'Add' : 'Thanh toán'}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </Modal>
  )
}

export default BulkAddCardModal
