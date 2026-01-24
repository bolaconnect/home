import React, { useState, useEffect } from 'react'
import DashboardLayout from '../../../components/layout/DashboardLayout'
import { usePage } from '../../../contexts/PageContext'
import Button from '../../../components/ui/Button'
import Badge from '../../../components/ui/Badge'
import Dropdown from '../../../components/ui/Dropdown'
import EmptyState from '../../../components/ui/EmptyState'
import Checkbox from '../../../components/ui/Checkbox'
import TwoFactorCode from '../../../components/ui/TwoFactorCode'
import CardDetailModal from '../Cards/components/CardDetailModal'
import MailDetailModal from '../Mails/components/MailDetailModal'
import { CardIcon, MailIcon, EyeIcon, EyeOffIcon, CopyIcon, EditIcon, TrashIcon, MoreVerticalIcon, DownloadIcon, SearchIcon, ChevronDownIcon, ChevronUpIcon, RefreshIcon } from '../../../components/icons'
import { copyToClipboard } from '../../../utils/copyToClipboard'

interface SharedCard {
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
  sharedBy: string
  sharedAt: string
}

interface SharedMail {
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
  sharedBy: string
  sharedAt: string
}

const Shared: React.FC = () => {
  const { setPageTitle, setPageDescription, setPageActions, setFilters } = usePage()
  const [activeTab, setActiveTab] = useState<'cards' | 'mails'>('cards')
  const [hoveredRow, setHoveredRow] = useState<string | null>(null)
  const [showAllInfo, setShowAllInfo] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCardPrefix, setFilterCardPrefix] = useState('')
  const [filterCardSuffix, setFilterCardSuffix] = useState('')
  const [filterExpiryDate, setFilterExpiryDate] = useState('')
  const [filterCVV, setFilterCVV] = useState('')
  const [isFilterExpanded, setIsFilterExpanded] = useState(false)
  const [selectedCardIds, setSelectedCardIds] = useState<Set<string>>(new Set())
  const [selectedMailIds, setSelectedMailIds] = useState<Set<string>>(new Set())
  const [isCardDetailModalOpen, setIsCardDetailModalOpen] = useState(false)
  const [isMailDetailModalOpen, setIsMailDetailModalOpen] = useState(false)
  const [selectedCard, setSelectedCard] = useState<SharedCard | null>(null)
  const [selectedMail, setSelectedMail] = useState<SharedMail | null>(null)

  const [sharedCards] = useState<SharedCard[]>([
    {
      id: '1',
      cardNumber: '4111111111111234',
      expiryDate: '12/25',
      cvv: '123',
      cardholderName: 'Nguyễn Văn A',
      status: 'add',
      package: 'Premium',
      scheduledType: 'date',
      scheduledValue: '2024-12-31',
      note: 'Thẻ được chia sẻ',
      sharedBy: 'Manager 1',
      sharedAt: '2024-01-15',
    },
    {
      id: '2',
      cardNumber: '5222222222225678',
      expiryDate: '10/24',
      cvv: '456',
      cardholderName: 'Trần Thị B',
      status: 'payment',
      package: 'Basic',
      scheduledType: 'time',
      scheduledValue: '14:30',
      note: 'Thẻ thanh toán được chia sẻ',
      sharedBy: 'Manager 2',
      sharedAt: '2024-01-16',
    },
    {
      id: '3',
      cardNumber: '4333333333339012',
      expiryDate: '08/26',
      cvv: '789',
      cardholderName: 'Lê Văn C',
      status: 'add',
      package: 'Premium',
      note: 'Thẻ mới được chia sẻ',
      sharedBy: 'Manager 1',
      sharedAt: '2024-01-17',
    },
    {
      id: '4',
      cardNumber: '5444444444443456',
      expiryDate: '06/25',
      cvv: '345',
      cardholderName: 'Hoàng Văn E',
      status: 'add',
      package: 'VIP',
      scheduledType: 'date',
      scheduledValue: '2025-01-15',
      note: 'Thẻ VIP được chia sẻ',
      sharedBy: 'Manager 3',
      sharedAt: '2024-01-18',
    },
  ])

  const [sharedMails] = useState<SharedMail[]>([
    {
      id: '1',
      email: 'shared@example.com',
      password: 'password123',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'recovery@example.com',
      package: 'Premium',
      status: 'active',
      scheduledType: 'date',
      scheduledValue: '2024-12-31',
      note: 'Mail được chia sẻ',
      sharedBy: 'Manager 1',
      sharedAt: '2024-01-15',
    },
    {
      id: '2',
      email: 'shared2@example.com',
      password: 'password456',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'recovery2@example.com',
      package: 'Basic',
      status: 'inactive',
      scheduledType: 'time',
      scheduledValue: '10:00',
      note: 'Mail phụ được chia sẻ',
      sharedBy: 'Manager 2',
      sharedAt: '2024-01-16',
    },
    {
      id: '3',
      email: 'shared3@example.com',
      password: 'password789',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'recovery3@example.com',
      package: 'Premium',
      status: 'active',
      note: 'Mail marketing được chia sẻ',
      sharedBy: 'Manager 1',
      sharedAt: '2024-01-17',
    },
    {
      id: '4',
      email: 'shared4@example.com',
      password: 'password012',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'recovery4@example.com',
      package: 'VIP',
      status: 'active',
      scheduledType: 'date',
      scheduledValue: '2025-01-15',
      note: 'Mail VIP được chia sẻ',
      sharedBy: 'Manager 3',
      sharedAt: '2024-01-18',
    },
  ])

  const maskCardNumber = (cardNumber: string): string => {
    if (cardNumber.length < 8) return cardNumber
    const first4 = cardNumber.slice(0, 4)
    const last4 = cardNumber.slice(-4)
    return `${first4} **** **** ${last4}`
  }

  const formatCardNumber = (cardNumber: string): string => {
    return cardNumber.replace(/(.{4})/g, '$1 ').trim()
  }

  const getMaskedPassword = (password: string, isHovered: boolean): string => {
    if (isHovered) return password
    const maxLength = Math.max(password.length, 12)
    return '•'.repeat(maxLength)
  }

  const handleCopy = async (text: string, field: string) => {
    const success = await copyToClipboard(text)
    if (success) {
      // TODO: Show toast
      console.log(`Copied ${field}: ${text}`)
    }
  }

  const handleSaveToOwn = (id: string, type: 'card' | 'mail') => {
    // TODO: Implement save to own
    console.log(`Save ${type} ${id} to own`)
  }

  const handleViewDetail = (item: SharedCard | SharedMail, type: 'card' | 'mail') => {
    if (type === 'card') {
      setSelectedCard(item as SharedCard)
      setIsCardDetailModalOpen(true)
    } else {
      setSelectedMail(item as SharedMail)
      setIsMailDetailModalOpen(true)
    }
  }

  const getStatusBadge = (status: string) => {
    if (status === 'add') {
      return <Badge variant="success">Add</Badge>
    }
    if (status === 'payment') {
      return <Badge variant="info">Thanh toán</Badge>
    }
    if (status === 'active') {
      return <Badge variant="success" dot>Active</Badge>
    }
    if (status === 'suspended') {
      return <Badge variant="error" dot>Suspended</Badge>
    }
    return <Badge variant="default" dot>Inactive</Badge>
  }

  const filteredCards = sharedCards.filter(card => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      const matchesCardNumber = card.cardNumber.toLowerCase().includes(query)
      const matchesName = card.cardholderName.toLowerCase().includes(query)
      const matchesNote = card.note?.toLowerCase().includes(query)
      const matchesSharedBy = card.sharedBy.toLowerCase().includes(query)
      if (!matchesCardNumber && !matchesName && !matchesNote && !matchesSharedBy) return false
    }
    if (filterCardPrefix && !card.cardNumber.startsWith(filterCardPrefix)) return false
    if (filterCardSuffix && !card.cardNumber.endsWith(filterCardSuffix)) return false
    if (filterExpiryDate && card.expiryDate !== filterExpiryDate) return false
    if (filterCVV && card.cvv !== filterCVV) return false
    return true
  })

  const filteredMails = sharedMails.filter(mail => {
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      const matchesEmail = mail.email.toLowerCase().includes(query)
      const matchesNote = mail.note?.toLowerCase().includes(query)
      const matchesSharedBy = mail.sharedBy.toLowerCase().includes(query)
      if (!matchesEmail && !matchesNote && !matchesSharedBy) return false
    }
    return true
  })

  const isAllCardsSelected = filteredCards.length > 0 && filteredCards.every(card => selectedCardIds.has(card.id))
  const isCardsIndeterminate = selectedCardIds.size > 0 && selectedCardIds.size < filteredCards.length

  const handleSelectAllCards = (checked: boolean) => {
    if (checked) {
      setSelectedCardIds(new Set(filteredCards.map(card => card.id)))
    } else {
      setSelectedCardIds(new Set())
    }
  }

  const handleSelectOneCard = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedCardIds)
    if (checked) {
      newSelected.add(id)
    } else {
      newSelected.delete(id)
    }
    setSelectedCardIds(newSelected)
  }

  const isAllMailsSelected = filteredMails.length > 0 && filteredMails.every(mail => selectedMailIds.has(mail.id))
  const isMailsIndeterminate = selectedMailIds.size > 0 && selectedMailIds.size < filteredMails.length

  const handleSelectAllMails = (checked: boolean) => {
    if (checked) {
      setSelectedMailIds(new Set(filteredMails.map(mail => mail.id)))
    } else {
      setSelectedMailIds(new Set())
    }
  }

  const handleSelectOneMail = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedMailIds)
    if (checked) {
      newSelected.add(id)
    } else {
      newSelected.delete(id)
    }
    setSelectedMailIds(newSelected)
  }

  useEffect(() => {
    setPageTitle('Dữ liệu chung')
    setPageDescription('Xem và quản lý dữ liệu được chia sẻ trong nhóm')
    setPageActions(undefined)
    setFilters(
      <div className="space-y-2">
        <div className="flex items-center gap-2 flex-wrap">
          <div className="relative flex-1 min-w-[180px] max-w-xs">
            <SearchIcon
              size={16}
              className="absolute left-2.5 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
            />
            <input
              type="text"
              placeholder="Tìm kiếm..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full h-8 pl-8 pr-2.5 text-xs bg-white border border-border-tertiary rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
            />
          </div>
          <button
            onClick={() => setIsFilterExpanded(!isFilterExpanded)}
            className="flex items-center gap-1.5 h-8 px-2.5 text-xs text-text-secondary hover:text-text-primary hover:bg-background-secondary rounded-lg transition-colors"
            title={isFilterExpanded ? 'Thu gọn bộ lọc' : 'Mở rộng bộ lọc'}
          >
            <span>Bộ lọc</span>
            {isFilterExpanded ? <ChevronUpIcon size={14} /> : <ChevronDownIcon size={14} />}
          </button>
          <div className="flex items-center gap-2 ml-auto">
            <button
              onClick={() => setShowAllInfo(!showAllInfo)}
              className={`flex items-center justify-center w-8 h-8 rounded-lg transition-colors ${
                showAllInfo
                  ? 'bg-primary text-white hover:bg-primary-hover'
                  : 'bg-background-tertiary text-text-primary hover:bg-background-secondary'
              }`}
              title={showAllInfo ? 'Ẩn thông tin' : 'Hiện tất cả thông tin'}
            >
              {showAllInfo ? <EyeOffIcon size={16} /> : <EyeIcon size={16} />}
            </button>
          </div>
        </div>
        {isFilterExpanded && activeTab === 'cards' && (
          <div className="flex items-center gap-3 flex-wrap pt-2 border-t border-border-tertiary">
            <div className="flex items-center gap-2">
              <label className="text-xs text-text-secondary whitespace-nowrap">Đầu thẻ:</label>
              <input
                type="text"
                placeholder="VD: 4111"
                value={filterCardPrefix}
                onChange={(e) => setFilterCardPrefix(e.target.value)}
                className="w-24 h-8 px-2 text-xs bg-white border border-border-tertiary rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-text-secondary whitespace-nowrap">Đuôi thẻ:</label>
              <input
                type="text"
                placeholder="VD: 1234"
                value={filterCardSuffix}
                onChange={(e) => setFilterCardSuffix(e.target.value)}
                className="w-24 h-8 px-2 text-xs bg-white border border-border-tertiary rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-text-secondary whitespace-nowrap">Hạn:</label>
              <input
                type="text"
                placeholder="VD: 12/25"
                value={filterExpiryDate}
                onChange={(e) => setFilterExpiryDate(e.target.value)}
                className="w-20 h-8 px-2 text-xs bg-white border border-border-tertiary rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-xs text-text-secondary whitespace-nowrap">CVV:</label>
              <input
                type="text"
                placeholder="VD: 123"
                value={filterCVV}
                onChange={(e) => setFilterCVV(e.target.value)}
                className="w-20 h-8 px-2 text-xs bg-white border border-border-tertiary rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
              />
            </div>
          </div>
        )}
      </div>
    )
    return () => {
      setPageTitle('Dashboard')
      setPageDescription(undefined)
      setPageActions(undefined)
      setFilters(undefined)
    }
  }, [setPageTitle, setPageDescription, setPageActions, setFilters, showAllInfo, searchQuery, activeTab, isFilterExpanded, filterCardPrefix, filterCardSuffix, filterExpiryDate, filterCVV])

  const handleBulkDeleteCards = () => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa ${selectedCardIds.size} thẻ đã chọn?`)) {
      // TODO: Implement bulk delete for shared cards
      console.log('Delete cards:', Array.from(selectedCardIds))
      setSelectedCardIds(new Set())
    }
  }

  const handleBulkDeleteMails = () => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa ${selectedMailIds.size} mail đã chọn?`)) {
      // TODO: Implement bulk delete for shared mails
      console.log('Delete mails:', Array.from(selectedMailIds))
      setSelectedMailIds(new Set())
    }
  }

  const handleBulkSaveToOwn = () => {
    if (activeTab === 'cards') {
      // TODO: Implement bulk save cards to own
      console.log('Save cards to own:', Array.from(selectedCardIds))
      setSelectedCardIds(new Set())
    } else {
      // TODO: Implement bulk save mails to own
      console.log('Save mails to own:', Array.from(selectedMailIds))
      setSelectedMailIds(new Set())
    }
  }

  return (
    <DashboardLayout>
      <div className="w-full">
        {/* Bulk Actions Toolbar - Gmail style */}
        {((activeTab === 'cards' && selectedCardIds.size > 0) || (activeTab === 'mails' && selectedMailIds.size > 0)) && (
          <div className="bg-primary/10 border border-primary/20 rounded-xl px-4 py-3 mb-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-text-primary">
                Đã chọn {activeTab === 'cards' ? selectedCardIds.size : selectedMailIds.size} {activeTab === 'cards' ? 'thẻ' : 'mail'}
              </span>
              <div className="h-4 w-px bg-border-tertiary" />
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleBulkSaveToOwn}
                  className="text-xs"
                >
                  <DownloadIcon size={14} className="mr-1.5" />
                  Lưu về
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={activeTab === 'cards' ? handleBulkDeleteCards : handleBulkDeleteMails}
                  className="text-xs"
                >
                  <TrashIcon size={14} className="mr-1.5" />
                  Xóa
                </Button>
              </div>
            </div>
            <button
              onClick={() => {
                if (activeTab === 'cards') {
                  setSelectedCardIds(new Set())
                } else {
                  setSelectedMailIds(new Set())
                }
              }}
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              Bỏ chọn
            </button>
          </div>
        )}

        {/* Tabs */}
        <div className="mb-6 border-b border-border-tertiary">
          <div className="flex gap-8">
            <button
              onClick={() => setActiveTab('cards')}
              className={`
                pb-3 px-1 text-sm font-medium transition-colors border-b-2
                ${
                  activeTab === 'cards'
                    ? 'text-primary border-primary'
                    : 'text-text-secondary border-transparent hover:text-text-primary'
                }
              `}
            >
              Thẻ ({filteredCards.length})
            </button>
            <button
              onClick={() => setActiveTab('mails')}
              className={`
                pb-3 px-1 text-sm font-medium transition-colors border-b-2
                ${
                  activeTab === 'mails'
                    ? 'text-primary border-primary'
                    : 'text-text-secondary border-transparent hover:text-text-primary'
                }
              `}
            >
              Mail ({filteredMails.length})
            </button>
          </div>
        </div>

        {/* Content */}
        {activeTab === 'cards' ? (
          <div className="bg-white border border-border-tertiary rounded-xl overflow-hidden shadow-sm">
            {filteredCards.length === 0 ? (
              <div className="p-12">
                <EmptyState
                  icon={<CardIcon size={64} />}
                  title="Chưa có thẻ được chia sẻ"
                  description="Các thẻ được chia sẻ trong nhóm sẽ hiển thị ở đây"
                />
              </div>
            ) : (
              <div className="overflow-x-auto overflow-y-visible">
                <table className="w-full">
                  <thead className="bg-background-secondary border-b border-border-tertiary">
                    <tr>
                      <th className="px-3 py-2 text-center text-xs font-medium uppercase tracking-wider text-text-secondary w-[3%]">
                        <Checkbox
                          checked={isAllCardsSelected}
                          ref={(input) => {
                            if (input) input.indeterminate = isCardsIndeterminate
                          }}
                          onChange={(e) => handleSelectAllCards(e.target.checked)}
                          className="justify-center"
                        />
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[15%]">
                        Số thẻ
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[8%]">
                        Hạn
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[8%]">
                        CVV
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[12%]">
                        Tên chủ thẻ
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[10%]">
                        Trạng thái
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[12%]">
                        Chia sẻ bởi
                      </th>
                      <th className="px-3 py-2 text-right text-xs font-medium uppercase tracking-wider text-text-secondary w-[10%]">
                        Thao tác
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-tertiary">
                    {filteredCards.map((card) => (
                      <tr
                        key={card.id}
                        className="h-8 hover:bg-background-secondary transition-colors"
                        onMouseEnter={() => setHoveredRow(card.id)}
                        onMouseLeave={() => setHoveredRow(null)}
                      >
                        <td className="px-3 py-1.5 whitespace-nowrap text-center">
                          <Checkbox
                            checked={selectedCardIds.has(card.id)}
                            onChange={(e) => handleSelectOneCard(card.id, e.target.checked)}
                            className="justify-center"
                          />
                        </td>
                        <td className="px-3 py-1.5 whitespace-nowrap">
                          <span
                            className="text-xs font-mono font-medium text-text-primary cursor-pointer hover:text-primary inline-block min-w-[140px]"
                            onClick={() => handleCopy(card.cardNumber, 'Số thẻ')}
                            title="Click để copy"
                          >
                            {showAllInfo || hoveredRow === card.id
                              ? formatCardNumber(card.cardNumber)
                              : maskCardNumber(card.cardNumber)}
                          </span>
                        </td>
                        <td className="px-3 py-1.5 whitespace-nowrap">
                          <span
                            className="text-xs font-mono text-text-primary cursor-pointer hover:text-primary inline-block min-w-[50px] text-center"
                            onClick={() => handleCopy(card.expiryDate, 'Hạn')}
                            title="Click để copy"
                          >
                            {showAllInfo || hoveredRow === card.id ? card.expiryDate : '••/••'}
                          </span>
                        </td>
                        <td className="px-3 py-1.5 whitespace-nowrap">
                          <span
                            className="text-xs font-mono text-text-primary cursor-pointer hover:text-primary inline-block min-w-[30px] text-center"
                            onClick={() => handleCopy(card.cvv, 'CVV')}
                            title="Click để copy"
                          >
                            {showAllInfo || hoveredRow === card.id ? card.cvv : '•••'}
                          </span>
                        </td>
                        <td className="px-3 py-1.5 whitespace-nowrap">
                          <span className="text-xs text-text-primary">{card.cardholderName}</span>
                        </td>
                        <td className="px-3 py-1.5 whitespace-nowrap">
                          {getStatusBadge(card.status)}
                        </td>
                        <td className="px-3 py-1.5 whitespace-nowrap">
                          <div className="flex flex-col">
                            <span className="text-xs text-text-primary">{card.sharedBy}</span>
                            <span className="text-[10px] text-text-secondary">{card.sharedAt}</span>
                          </div>
                        </td>
                        <td className="px-3 py-1.5 whitespace-nowrap text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              className="text-primary hover:text-primary-hover text-xs"
                              title="Xem chi tiết"
                              onClick={() => handleViewDetail(card, 'card')}
                            >
                              <EyeIcon size={14} />
                            </button>
                            <Dropdown
                              trigger={
                                <button className="text-text-secondary hover:text-text-primary p-1 rounded hover:bg-background-secondary transition-colors">
                                  <MoreVerticalIcon size={16} />
                                </button>
                              }
                              items={[
                                {
                                  label: 'Lưu về của riêng',
                                  icon: DownloadIcon,
                                  onClick: () => handleSaveToOwn(card.id, 'card'),
                                },
                                {
                                  label: 'Chia sẻ lại',
                                  icon: CopyIcon,
                                  onClick: () => {
                                    // TODO: Implement reshare
                                    console.log('Chia sẻ lại card:', card.id)
                                  },
                                },
                                {
                                  label: 'Xóa',
                                  icon: TrashIcon,
                                  onClick: () => {
                                    // TODO: Implement delete
                                    console.log('Xóa card:', card.id)
                                  },
                                  danger: true,
                                },
                              ]}
                              align="right"
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        ) : (
          <div className="bg-white border border-border-tertiary rounded-xl overflow-hidden shadow-sm">
            {filteredMails.length === 0 ? (
              <div className="p-12">
                <EmptyState
                  icon={<MailIcon size={64} />}
                  title="Chưa có mail được chia sẻ"
                  description="Các mail được chia sẻ trong nhóm sẽ hiển thị ở đây"
                />
              </div>
            ) : (
              <div className="overflow-x-auto overflow-y-visible">
                <table className="w-full">
                  <thead className="bg-background-secondary border-b border-border-tertiary">
                    <tr>
                      <th className="px-3 py-2 text-center text-xs font-medium uppercase tracking-wider text-text-secondary w-[3%]">
                        <Checkbox
                          checked={isAllMailsSelected}
                          ref={(input) => {
                            if (input) input.indeterminate = isMailsIndeterminate
                          }}
                          onChange={(e) => handleSelectAllMails(e.target.checked)}
                          className="justify-center"
                        />
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[18%]">
                        Email
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[15%]">
                        Mật khẩu
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[10%]">
                        2FA
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[10%]">
                        Trạng thái
                      </th>
                      <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[12%]">
                        Chia sẻ bởi
                      </th>
                      <th className="px-3 py-2 text-right text-xs font-medium uppercase tracking-wider text-text-secondary w-[10%]">
                        Thao tác
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border-tertiary">
                    {filteredMails.map((mail) => (
                      <tr
                        key={mail.id}
                        className="h-8 hover:bg-background-secondary transition-colors"
                        onMouseEnter={() => setHoveredRow(mail.id)}
                        onMouseLeave={() => setHoveredRow(null)}
                      >
                        <td className="px-3 py-1.5 whitespace-nowrap text-center">
                          <Checkbox
                            checked={selectedMailIds.has(mail.id)}
                            onChange={(e) => handleSelectOneMail(mail.id, e.target.checked)}
                            className="justify-center"
                          />
                        </td>
                        <td className="px-3 py-1.5 whitespace-nowrap">
                          <span
                            className="text-xs text-primary font-medium cursor-pointer hover:text-primary-hover"
                            onClick={() => handleCopy(mail.email, 'Email')}
                            title="Click để copy"
                          >
                            {mail.email}
                          </span>
                        </td>
                        <td className="px-3 py-1.5 whitespace-nowrap">
                          <span
                            className="text-xs font-mono text-text-primary cursor-pointer hover:text-primary inline-block min-w-[100px]"
                            onClick={() => handleCopy(mail.password, 'Mật khẩu')}
                            title="Click để copy"
                          >
                            {getMaskedPassword(mail.password, showAllInfo || hoveredRow === mail.id)}
                          </span>
                        </td>
                        <td className="px-3 py-1.5 whitespace-nowrap">
                          {mail.twoFactorSecret ? (
                            <TwoFactorCode
                              secret={mail.twoFactorSecret}
                              onCopy={(code) => handleCopy(code, 'Mã 2FA')}
                              showCopyButton={false}
                              clickable={true}
                              className="text-xs"
                            />
                          ) : (
                            <span className="text-xs text-text-secondary">-</span>
                          )}
                        </td>
                        <td className="px-3 py-1.5 whitespace-nowrap">
                          {getStatusBadge(mail.status)}
                        </td>
                        <td className="px-3 py-1.5 whitespace-nowrap">
                          <div className="flex flex-col">
                            <span className="text-xs text-text-primary">{mail.sharedBy}</span>
                            <span className="text-[10px] text-text-secondary">{mail.sharedAt}</span>
                          </div>
                        </td>
                        <td className="px-3 py-1.5 whitespace-nowrap text-right">
                          <div className="flex items-center justify-end gap-2">
                            <button
                              className="text-primary hover:text-primary-hover text-xs"
                              title="Xem chi tiết"
                              onClick={() => handleViewDetail(mail, 'mail')}
                            >
                              <EyeIcon size={14} />
                            </button>
                            <Dropdown
                              trigger={
                                <button className="text-text-secondary hover:text-text-primary p-1 rounded hover:bg-background-secondary transition-colors">
                                  <MoreVerticalIcon size={16} />
                                </button>
                              }
                              items={[
                                {
                                  label: 'Lưu về của riêng',
                                  icon: DownloadIcon,
                                  onClick: () => handleSaveToOwn(mail.id, 'mail'),
                                },
                                {
                                  label: 'Chia sẻ lại',
                                  icon: CopyIcon,
                                  onClick: () => {
                                    // TODO: Implement reshare
                                    console.log('Chia sẻ lại mail:', mail.id)
                                  },
                                },
                                {
                                  label: 'Xóa',
                                  icon: TrashIcon,
                                  onClick: () => {
                                    // TODO: Implement delete
                                    console.log('Xóa mail:', mail.id)
                                  },
                                  danger: true,
                                },
                              ]}
                              align="right"
                            />
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {/* Modals */}
        {selectedCard && (
          <CardDetailModal
            isOpen={isCardDetailModalOpen}
            onClose={() => {
              setIsCardDetailModalOpen(false)
              setSelectedCard(null)
            }}
            card={selectedCard}
            onEdit={() => {}}
            onDelete={() => {}}
          />
        )}
        {selectedMail && (
          <MailDetailModal
            isOpen={isMailDetailModalOpen}
            onClose={() => {
              setIsMailDetailModalOpen(false)
              setSelectedMail(null)
            }}
            mail={selectedMail}
            onEdit={() => {}}
            onDelete={() => {}}
          />
        )}
      </div>
    </DashboardLayout>
  )
}

export default Shared
