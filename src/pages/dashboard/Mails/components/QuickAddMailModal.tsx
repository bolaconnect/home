import React, { useState } from 'react'
import Modal from '../../../../components/ui/Modal'
import Button from '../../../../components/ui/Button'
import Input from '../../../../components/ui/Input'

interface QuickAddMailModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (mail: {
    email: string
    password: string
    twoFactorSecret?: string
    status: 'active' | 'inactive' | 'suspended'
    package?: string
  }) => void
}

const QuickAddMailModal: React.FC<QuickAddMailModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [twoFactorSecret, setTwoFactorSecret] = useState('')
  const [status, setStatus] = useState<'active' | 'inactive' | 'suspended'>('active')
  const [packageValue, setPackageValue] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!email || !password) {
      return
    }
    onAdd({
      email,
      password,
      twoFactorSecret: twoFactorSecret || undefined,
      status,
      package: packageValue || undefined,
    })
    handleClose()
  }

  const handleClose = () => {
    setEmail('')
    setPassword('')
    setTwoFactorSecret('')
    setStatus('active')
    setPackageValue('')
    onClose()
  }

  const footer = (
    <div className="flex items-center justify-end gap-3">
      <Button variant="secondary" onClick={handleClose}>
        Hủy
      </Button>
      <Button variant="primary" onClick={handleSubmit}>
        Thêm mail
      </Button>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Thêm mail"
      size="sm"
      footer={footer}
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <Input
          label="Email"
          required
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="example@gmail.com"
        />

        <Input
          label="Mật khẩu"
          required
          type="password"
          showPasswordToggle
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
        />

        <Input
          label="2FA Secret (tùy chọn)"
          value={twoFactorSecret}
          onChange={(e) => setTwoFactorSecret(e.target.value)}
          placeholder="ABCD1234EFGH5678"
        />

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Trạng thái
            </label>
            <select
              value={status}
              onChange={(e) => setStatus(e.target.value as 'active' | 'inactive' | 'suspended')}
              className="w-full h-11 px-4 py-3 bg-white border border-border-light rounded-md text-base text-text-primary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-apple"
            >
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Gói bắn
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

export default QuickAddMailModal
