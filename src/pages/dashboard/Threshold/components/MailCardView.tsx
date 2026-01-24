import React, { useState, useMemo, useCallback } from 'react'
import Badge from '../../../../components/ui/Badge'
import { MailIcon, CardIcon, EyeIcon, EyeOffIcon, CopyIcon } from '../../../../components/icons'
import { copyToClipboard } from '../../../../utils/copyToClipboard'

interface Mail {
  id: string
  email: string
  password: string
  status: 'active' | 'inactive' | 'suspended'
  package?: string
}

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
}

interface MailCardViewProps {
  mails: Mail[]
  cards: Card[]
  mailCardMapping: Record<string, string[]>
  showAllInfo: boolean
  onToggleShowAll: () => void
}

const MailCardView: React.FC<MailCardViewProps> = ({
  mails,
  cards,
  mailCardMapping,
  showAllInfo,
  onToggleShowAll,
}) => {
  const [selectedMailId, setSelectedMailId] = useState<string | null>(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive' | 'suspended'>('all')
  const [hoveredCardRow, setHoveredCardRow] = useState<string | null>(null)

  const filteredMails = useMemo(() => {
    let filtered = mails

    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      filtered = filtered.filter(mail => 
        mail.email.toLowerCase().includes(query) ||
        mail.package?.toLowerCase().includes(query)
      )
    }

    if (filterStatus !== 'all') {
      filtered = filtered.filter(mail => mail.status === filterStatus)
    }

    return filtered
  }, [mails, searchQuery, filterStatus])

  const selectedCards = useMemo(() => {
    if (!selectedMailId) return []
    const cardIds = mailCardMapping[selectedMailId] || []
    return cards.filter(card => cardIds.includes(card.id))
  }, [selectedMailId, mailCardMapping, cards])

  const getStatusBadge = useCallback((status: 'add' | 'payment') => {
    return status === 'add' ? (
      <Badge variant="success" size="sm">Add</Badge>
    ) : (
      <Badge variant="warning" size="sm">Payment</Badge>
    )
  }, [])

  const maskCardNumber = useCallback((cardNumber: string) => {
    if (showAllInfo) return cardNumber.replace(/(.{4})/g, '$1 ').trim()
    return '**** **** **** ' + cardNumber.slice(-4)
  }, [showAllInfo])

  const maskCVV = useCallback((cvv: string) => {
    return showAllInfo ? cvv : '***'
  }, [showAllInfo])

  const maskExpiry = useCallback((expiry: string) => {
    return showAllInfo ? expiry : '**/**'
  }, [showAllInfo])

  const handleCopyCard = useCallback(async (card: Card) => {
    const text = `${card.cardNumber}|${card.expiryDate}|${card.cvv}|${card.cardholderName}`
    await copyToClipboard(text)
  }, [])

  return (
    <div className="grid grid-cols-[320px_1fr] gap-3 h-[calc(100vh-180px)] overflow-hidden">
      {/* Left: Mail List */}
      <div className="bg-white border border-border-tertiary rounded-xl overflow-hidden flex flex-col">
        <div className="px-3 py-2 border-b border-border-tertiary bg-background-secondary flex items-center justify-between">
          <h3 className="text-xs font-semibold text-text-primary">Danh sách Mail</h3>
          <button
            onClick={onToggleShowAll}
            className="flex items-center gap-1 px-2 h-6 rounded hover:bg-background-tertiary transition-colors text-text-secondary hover:text-text-primary"
            title={showAllInfo ? 'Ẩn thông tin' : 'Hiện thông tin'}
          >
            {showAllInfo ? <EyeOffIcon size={14} /> : <EyeIcon size={14} />}
          </button>
        </div>
        
        {/* Search and Filter */}
        <div className="px-3 py-2 border-b border-border-tertiary space-y-2">
          <div className="relative">
            <input
              type="text"
              placeholder="Tìm mail..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-7 pl-7 pr-2 text-xs bg-white border border-border-tertiary rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary"
            />
            <MailIcon size={14} className="absolute left-2 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none" />
          </div>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as any)}
            className="w-full h-7 px-2 text-xs bg-white border border-border-tertiary rounded-lg text-text-primary focus:outline-none focus:ring-1 focus:ring-primary/20 focus:border-primary"
          >
            <option value="all">Tất cả</option>
            <option value="active">Active</option>
            <option value="inactive">Inactive</option>
            <option value="suspended">Suspended</option>
          </select>
        </div>

        <div className="flex-1 overflow-y-auto">
          {filteredMails.length === 0 ? (
            <div className="p-6 text-center">
              <MailIcon size={40} className="mx-auto mb-2 text-text-tertiary" />
              <p className="text-xs text-text-secondary">Không tìm thấy mail</p>
            </div>
          ) : (
            <div className="divide-y divide-border-tertiary">
              {filteredMails.map((mail) => (
                <button
                  key={mail.id}
                  onClick={() => setSelectedMailId(mail.id === selectedMailId ? null : mail.id)}
                  className={`
                    w-full p-2 text-left hover:bg-background-secondary transition-colors
                    ${selectedMailId === mail.id ? 'bg-primary/5 border-l-2 border-l-primary' : ''}
                  `}
                >
                  <div className="flex items-center justify-between mb-0.5">
                    <p className="text-xs font-medium text-text-primary truncate flex-1">{mail.email}</p>
                    <span
                      className={`
                        px-1.5 py-0.5 rounded text-[10px] font-medium ml-1.5 flex-shrink-0
                        ${
                          mail.status === 'active'
                            ? 'bg-success/10 text-success'
                            : mail.status === 'suspended'
                            ? 'bg-error/10 text-error'
                            : 'bg-background-tertiary text-text-secondary'
                        }
                      `}
                    >
                      {mail.status === 'active' ? 'A' : mail.status === 'suspended' ? 'S' : 'I'}
                    </span>
                  </div>
                  {mail.package && (
                    <p className="text-[10px] text-text-secondary truncate">Gói: {mail.package}</p>
                  )}
                  <p className="text-[10px] text-text-tertiary mt-0.5">
                    {(mailCardMapping[mail.id] || []).length} thẻ
                  </p>
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Right: Cards List */}
      <div className="bg-white border border-border-tertiary rounded-xl overflow-hidden flex flex-col">
        <div className="px-3 py-2 border-b border-border-tertiary bg-background-secondary">
          <h3 className="text-xs font-semibold text-text-primary">
            {selectedMailId 
              ? `Thẻ đi cùng (${selectedCards.length})`
              : 'Chọn mail để xem thẻ'
            }
          </h3>
        </div>
        <div className="flex-1 overflow-y-auto">
          {!selectedMailId ? (
            <div className="p-6 text-center">
              <CardIcon size={40} className="mx-auto mb-2 text-text-tertiary" />
              <p className="text-xs text-text-secondary">Chọn một mail để xem thẻ đi cùng</p>
            </div>
          ) : selectedCards.length === 0 ? (
            <div className="p-6 text-center">
              <CardIcon size={40} className="mx-auto mb-2 text-text-tertiary" />
              <p className="text-xs text-text-secondary">Mail này chưa có thẻ nào</p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-background-secondary border-b border-border-tertiary sticky top-0">
                  <tr>
                    <th className="px-2 py-1.5 text-left text-[10px] font-medium uppercase tracking-wider text-text-secondary w-[18%]">Số thẻ</th>
                    <th className="px-2 py-1.5 text-left text-[10px] font-medium uppercase tracking-wider text-text-secondary w-[10%]">Hạn</th>
                    <th className="px-2 py-1.5 text-left text-[10px] font-medium uppercase tracking-wider text-text-secondary w-[10%]">CVV</th>
                    <th className="px-2 py-1.5 text-left text-[10px] font-medium uppercase tracking-wider text-text-secondary w-[15%]">Tên</th>
                    <th className="px-2 py-1.5 text-left text-[10px] font-medium uppercase tracking-wider text-text-secondary w-[12%]">Trạng thái</th>
                    <th className="px-2 py-1.5 text-left text-[10px] font-medium uppercase tracking-wider text-text-secondary w-[12%]">Gói</th>
                    <th className="px-2 py-1.5 text-left text-[10px] font-medium uppercase tracking-wider text-text-secondary w-[15%]">Hẹn giờ</th>
                    <th className="px-2 py-1.5 text-left text-[10px] font-medium uppercase tracking-wider text-text-secondary w-[8%]">Thao tác</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-tertiary">
                  {selectedCards.map((card) => (
                    <tr
                      key={card.id}
                      className="hover:bg-background-secondary transition-colors"
                      onMouseEnter={() => setHoveredCardRow(card.id)}
                      onMouseLeave={() => setHoveredCardRow(null)}
                    >
                      <td className="px-2 py-1.5">
                        <span
                          className="text-[11px] text-text-primary font-mono cursor-pointer hover:text-primary"
                          onClick={() => handleCopyCard(card)}
                          title={hoveredCardRow === card.id ? card.cardNumber.replace(/(.{4})/g, '$1 ').trim() : 'Click để copy'}
                        >
                          {hoveredCardRow === card.id && !showAllInfo
                            ? card.cardNumber.replace(/(.{4})/g, '$1 ').trim()
                            : maskCardNumber(card.cardNumber)}
                        </span>
                      </td>
                      <td className="px-2 py-1.5">
                        <span
                          className="text-[11px] text-text-secondary font-mono inline-block min-w-[40px]"
                          title={hoveredCardRow === card.id ? card.expiryDate : undefined}
                        >
                          {hoveredCardRow === card.id && !showAllInfo ? card.expiryDate : maskExpiry(card.expiryDate)}
                        </span>
                      </td>
                      <td className="px-2 py-1.5">
                        <span
                          className="text-[11px] text-text-secondary font-mono inline-block min-w-[30px]"
                          title={hoveredCardRow === card.id ? card.cvv : undefined}
                        >
                          {hoveredCardRow === card.id && !showAllInfo ? card.cvv : maskCVV(card.cvv)}
                        </span>
                      </td>
                      <td className="px-2 py-1.5">
                        <span className="text-[11px] text-text-primary truncate block">{card.cardholderName}</span>
                      </td>
                      <td className="px-2 py-1.5">{getStatusBadge(card.status)}</td>
                      <td className="px-2 py-1.5">
                        <span className="text-[11px] text-text-secondary truncate block">{card.package || '-'}</span>
                      </td>
                      <td className="px-2 py-1.5">
                        <span className="text-[11px] text-text-secondary">
                          {card.scheduledValue
                            ? `${card.scheduledType === 'date' ? 'Ngày' : 'Giờ'} ${card.scheduledValue}`
                            : '-'}
                        </span>
                      </td>
                      <td className="px-2 py-1.5">
                        <button
                          onClick={() => handleCopyCard(card)}
                          className="text-primary hover:text-primary-hover"
                          title="Copy thẻ"
                        >
                          <CopyIcon size={12} />
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default MailCardView
