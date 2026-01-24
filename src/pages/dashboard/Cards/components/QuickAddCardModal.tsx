import React, { useState } from 'react'
import Modal from '../../../../components/ui/Modal'
import Button from '../../../../components/ui/Button'
import Input from '../../../../components/ui/Input'

interface QuickAddCardModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (card: {
    cardNumber: string
    expiryDate: string
    cvv: string
    cardholderName: string
    status: 'add' | 'payment'
    package?: string
  }) => void
}

const QuickAddCardModal: React.FC<QuickAddCardModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [cardNumber, setCardNumber] = useState('')
  const [expiryDate, setExpiryDate] = useState('')
  const [cvv, setCvv] = useState('')
  const [cardholderName, setCardholderName] = useState('')
  const [status, setStatus] = useState<'add' | 'payment'>('add')
  const [packageValue, setPackageValue] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!cardNumber || !expiryDate || !cvv || !cardholderName) {
      return
    }
    onAdd({
      cardNumber: cardNumber.replace(/\s/g, ''),
      expiryDate,
      cvv,
      cardholderName,
      status,
      package: packageValue || undefined,
    })
    handleClose()
  }

  const handleClose = () => {
    setCardNumber('')
    setExpiryDate('')
    setCvv('')
    setCardholderName('')
    setStatus('add')
    setPackageValue('')
    onClose()
  }

  const formatCardNumber = (value: string) => {
    const cleaned = value.replace(/\s/g, '')
    const formatted = cleaned.replace(/(.{4})/g, '$1 ').trim()
    return formatted.slice(0, 19) // Max 16 digits + 3 spaces
  }

  const handleCardNumberChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const formatted = formatCardNumber(e.target.value)
    setCardNumber(formatted)
  }

  const footer = (
    <div className="flex items-center justify-end gap-3">
      <Button variant="secondary" onClick={handleClose}>
        Hủy
      </Button>
      <Button variant="primary" onClick={handleSubmit}>
        Thêm thẻ
      </Button>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Thêm thẻ"
      size="sm"
      footer={footer}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Số thẻ"
          required
          value={cardNumber}
          onChange={handleCardNumberChange}
          placeholder="4111 1111 1111 1234"
          maxLength={19}
        />

        <div className="grid grid-cols-2 gap-4">
          <Input
            label="Hạn"
            required
            value={expiryDate}
            onChange={(e) => setExpiryDate(e.target.value)}
            placeholder="12/25"
            maxLength={5}
          />
          <Input
            label="CVV"
            required
            value={cvv}
            onChange={(e) => setCvv(e.target.value.replace(/\D/g, '').slice(0, 4))}
            placeholder="123"
            maxLength={4}
            type="password"
          />
        </div>

        <Input
          label="Tên chủ thẻ"
          required
          value={cardholderName}
          onChange={(e) => setCardholderName(e.target.value)}
          placeholder="Nguyễn Văn A"
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Trạng thái
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as 'add' | 'payment')}
              className="w-full h-11 px-4 py-3 bg-white border border-border-light rounded-md text-base text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-apple"
            >
              <option value="add">Add</option>
              <option value="payment">Thanh toán</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Gói bắn được
            </label>
            <select
              value={packageValue}
              onChange={(e) => setPackageValue(e.target.value)}
              className="w-full h-11 px-4 py-3 bg-white border border-border-light rounded-md text-base text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-apple"
            >
              <option value="">Không có</option>
              <option value="Premium">Premium</option>
              <option value="Standard">Standard</option>
              <option value="Basic">Basic</option>
              <option value="Free">Free</option>
            </select>
          </div>
        </div>
      </form>
    </Modal>
  )
}

export default QuickAddCardModal
