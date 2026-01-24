import React, { useState, useMemo } from 'react'
import Modal from '../../../../components/ui/Modal'
import Button from '../../../../components/ui/Button'
import Checkbox from '../../../../components/ui/Checkbox'
import { SearchIcon, MailIcon } from '../../../../components/icons'

interface Mail {
  id: string
  email: string
  password: string
  status: 'active' | 'inactive' | 'suspended'
  package?: string
}

interface SelectMailModalProps {
  isOpen: boolean
  onClose: () => void
  onSelect: (mailId: string) => void
  mails: Mail[]
  title: string
}

const SelectMailModal: React.FC<SelectMailModalProps> = ({
  isOpen,
  onClose,
  onSelect,
  mails,
  title,
}) => {
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedMailId, setSelectedMailId] = useState<string | null>(null)

  const filteredMails = useMemo(() => {
    if (!searchQuery) return mails
    const query = searchQuery.toLowerCase()
    return mails.filter(mail => 
      mail.email.toLowerCase().includes(query) ||
      mail.package?.toLowerCase().includes(query)
    )
  }, [mails, searchQuery])

  const handleConfirm = () => {
    if (selectedMailId) {
      onSelect(selectedMailId)
      setSelectedMailId(null)
      setSearchQuery('')
      onClose()
    }
  }

  const footer = (
    <div className="flex items-center justify-end gap-3">
      <Button variant="secondary" onClick={onClose}>
        Hủy
      </Button>
      <Button 
        variant="primary" 
        onClick={handleConfirm}
        disabled={!selectedMailId}
      >
        Xác nhận
      </Button>
    </div>
  )

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title={title}
      size="md"
      footer={footer}
    >
      <div className="space-y-4">
        {/* Search */}
        <div className="relative">
          <SearchIcon
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
          />
          <input
            type="text"
            placeholder="Tìm kiếm mail..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-10 pl-10 pr-3 text-sm bg-white border border-border-tertiary rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>

        {/* Mail List */}
        <div className="max-h-[400px] overflow-y-auto border border-border-tertiary rounded-lg">
          {filteredMails.length === 0 ? (
            <div className="p-8 text-center">
              <MailIcon size={48} className="mx-auto mb-3 text-text-tertiary" />
              <p className="text-sm text-text-secondary">Không tìm thấy mail nào</p>
            </div>
          ) : (
            <div className="divide-y divide-border-tertiary">
              {filteredMails.map((mail) => (
                <label
                  key={mail.id}
                  className={`
                    flex items-center gap-3 p-3 cursor-pointer hover:bg-background-secondary transition-colors
                    ${selectedMailId === mail.id ? 'bg-primary/5' : ''}
                  `}
                >
                  <Checkbox
                    checked={selectedMailId === mail.id}
                    onChange={(e) => setSelectedMailId(e.target.checked ? mail.id : null)}
                  />
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-medium text-text-primary truncate">
                      {mail.email}
                    </p>
                    {mail.package && (
                      <p className="text-xs text-text-secondary mt-0.5">
                        Gói: {mail.package}
                      </p>
                    )}
                  </div>
                  <span
                    className={`
                      px-2 py-1 rounded text-xs font-medium
                      ${
                        mail.status === 'active'
                          ? 'bg-success/10 text-success'
                          : mail.status === 'suspended'
                          ? 'bg-error/10 text-error'
                          : 'bg-background-tertiary text-text-secondary'
                      }
                    `}
                  >
                    {mail.status === 'active' ? 'Active' : mail.status === 'suspended' ? 'Suspended' : 'Inactive'}
                  </span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
    </Modal>
  )
}

export default SelectMailModal
