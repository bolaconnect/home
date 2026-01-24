import React, { useState } from 'react'
import Modal from '../../../../components/ui/Modal'
import Button from '../../../../components/ui/Button'

interface BulkAddMailModalProps {
  isOpen: boolean
  onClose: () => void
  onAdd: (mails: Array<{
    email: string
    password: string
    twoFactorSecret?: string
    status: 'active' | 'inactive' | 'suspended'
    package?: string
    scheduledType?: 'date' | 'time'
    scheduledValue?: string
    note?: string
  }>) => void
}

const BulkAddMailModal: React.FC<BulkAddMailModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const [text, setText] = useState('')
  const [preview, setPreview] = useState<Array<{
    email: string
    password: string
    twoFactorSecret?: string
    status: 'active' | 'inactive' | 'suspended'
    package?: string
  }>>([])

  const parseMailLine = (line: string): {
    email: string
    password: string
    twoFactorSecret?: string
    status: 'active' | 'inactive' | 'suspended'
    package?: string
    scheduledType?: 'date' | 'time'
    scheduledValue?: string
    note?: string
  } | null => {
    const trimmed = line.trim()
    if (!trimmed) return null

    // Format: email  password  2fa  gói  trạng thái  hẹn giờ  ghi chú (2 dấu cách)
    const parts = trimmed.split(/\s{2,}/).map(p => p.trim())
    
    if (parts.length < 2) return null

    const email = parts[0] || ''
    const password = parts[1] || ''
    const twoFactorSecret = parts[2] || undefined
    const packageValue = parts[3] || undefined
    const statusText = parts[4]?.toLowerCase() || 'active'
    const scheduledValue = parts[5] || undefined
    const note = parts[6] || undefined

    let status: 'active' | 'inactive' | 'suspended' = 'active'
    if (statusText.includes('suspended')) {
      status = 'suspended'
    } else if (statusText.includes('inactive')) {
      status = 'inactive'
    }

    let scheduledType: 'date' | 'time' | undefined = undefined
    if (scheduledValue) {
      scheduledType = scheduledValue.includes(':') ? 'time' : 'date'
    }

    return {
      email,
      password,
      twoFactorSecret,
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
      .map(parseMailLine)
      .filter((mail): mail is NonNullable<typeof mail> => mail !== null)
      .slice(0, 10) // Preview tối đa 10 dòng

    setPreview(parsed)
  }

  const handleSubmit = () => {
    const lines = text.split('\n').filter(line => line.trim())
    const mails = lines
      .map(parseMailLine)
      .filter((mail): mail is NonNullable<typeof mail> => mail !== null)

    if (mails.length === 0) {
      alert('Không có dữ liệu hợp lệ để thêm')
      return
    }

    onAdd(mails)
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
          <span>Đã nhận diện {preview.length} mail{preview.length >= 10 ? '+' : ''}</span>
        )}
      </div>
      <div className="flex items-center gap-3">
        <Button variant="secondary" onClick={handleClose}>
          Hủy
        </Button>
        <Button variant="primary" onClick={handleSubmit} disabled={preview.length === 0}>
          Thêm {preview.length > 0 ? `${preview.length} mail` : ''}
        </Button>
      </div>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={handleClose}
      title="Thêm mail nhanh (Paste nhiều dòng)"
      size="md"
      footer={footer}
    >
      <div className="space-y-4">
        <div>
          <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
            Dán dữ liệu (Format: email  password  2fa  gói  trạng thái  hẹn giờ  ghi chú - cách nhau 2 dấu cách)
          </label>
          <textarea
            value={text}
            onChange={handleTextChange}
            placeholder="example1@gmail.com  password123  ABCD1234  Premium  Active  Ngày 2024-12-31  Ghi chú&#10;example2@gmail.com  pass456  EFGH5678  Standard  Inactive  "
            className="w-full h-48 px-4 py-3 bg-white border border-border-light rounded-md text-sm text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary transition-apple font-mono resize-none"
          />
          <p className="mt-2 text-xs text-text-secondary">
            Mỗi dòng là một mail, các trường cách nhau bằng 2 dấu cách
          </p>
        </div>

        {preview.length > 0 && (
          <div>
            <label className="block text-xs font-medium uppercase tracking-wider text-text-secondary mb-2">
              Xem trước ({preview.length} mail)
            </label>
            <div className="max-h-48 overflow-y-auto border border-border-tertiary rounded-md bg-background-secondary">
              <div className="divide-y divide-border-tertiary">
                {preview.map((mail, index) => (
                  <div key={index} className="px-4 py-2 text-xs">
                    <div className="flex items-center gap-4">
                      <span className="text-primary font-medium">{mail.email}</span>
                      <span className="text-text-secondary">••••••••</span>
                      <span className="text-text-secondary">{mail.twoFactorSecret || '-'}</span>
                      <span className="text-text-secondary">{mail.package || '-'}</span>
                      <span className={
                        mail.status === 'active' ? 'text-success' :
                        mail.status === 'suspended' ? 'text-error' :
                        'text-text-secondary'
                      }>
                        {mail.status === 'active' ? 'Active' :
                         mail.status === 'suspended' ? 'Suspended' :
                         'Inactive'}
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

export default BulkAddMailModal
