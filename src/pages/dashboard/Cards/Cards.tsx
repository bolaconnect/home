import React, { useState, useEffect, useMemo } from 'react'
import DashboardLayout from '../../../components/layout/DashboardLayout'
import { usePage } from '../../../contexts/PageContext'
import { useConfirm } from '../../../contexts/ConfirmContext'
import { useToast } from '../../../components/ui/Toast'
import Button from '../../../components/ui/Button'
import Badge from '../../../components/ui/Badge'
import Dropdown from '../../../components/ui/Dropdown'
import EmptyState from '../../../components/ui/EmptyState'
import Checkbox from '../../../components/ui/Checkbox'
import CardDetailModal from './components/CardDetailModal'
import QuickAddCardModal from './components/QuickAddCardModal'
import BulkAddCardModal from './components/BulkAddCardModal'
import SelectMailModal from './components/SelectMailModal'
import { PlusIcon, EditIcon, TrashIcon, MoreVerticalIcon, CardIcon, EyeIcon, EyeOffIcon, CopyIcon, SearchIcon, ChevronDownIcon, ChevronUpIcon, DatabaseIcon } from '../../../components/icons'
import { copyToClipboard } from '../../../utils/copyToClipboard'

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
  isShared?: boolean
}

const Cards: React.FC = () => {
  const { setPageTitle, setPageDescription, setPageActions, setFilters } = usePage()
  const { confirm } = useConfirm()
  const { show: showToast } = useToast()
  const [hoveredRow, setHoveredRow] = useState<string | null>(null)
  const [editingCell, setEditingCell] = useState<{ rowId: string; field: string } | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [selectedCardForDetail, setSelectedCardForDetail] = useState<Card | null>(null)
  const [isQuickAddModalOpen, setIsQuickAddModalOpen] = useState(false)
  const [isBulkAddModalOpen, setIsBulkAddModalOpen] = useState(false)
  const [showAllInfo, setShowAllInfo] = useState(false)
  const [isSelectMailModalOpen, setIsSelectMailModalOpen] = useState(false)
  const [selectMailType, setSelectMailType] = useState<'threshold' | '533' | null>(null)
  const [selectedCardIdsForMail, setSelectedCardIdsForMail] = useState<Set<string>>(new Set())
  
  // Mock mails data - in real app, this would come from context or API
  const [availableMails] = useState([
    { id: '1', email: 'example@gmail.com', password: 'password123', status: 'active' as const, package: 'Premium' },
    { id: '2', email: 'testuser@yahoo.com', password: 'securepass456', status: 'active' as const, package: 'Basic' },
    { id: '3', email: 'admin@outlook.com', password: 'admin789', status: 'inactive' as const, package: 'Premium' },
    { id: '4', email: 'support@hotmail.com', password: 'support2024', status: 'active' as const, package: 'Basic' },
    { id: '5', email: 'vip@protonmail.com', password: 'vipsecure123', status: 'active' as const, package: 'VIP' },
  ])
  const [filterStatus, setFilterStatus] = useState<'all' | 'add' | 'payment'>('all')
  const [filterPackage, setFilterPackage] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [filterCardPrefix, setFilterCardPrefix] = useState('')
  const [filterCardSuffix, setFilterCardSuffix] = useState('')
  const [filterExpiryDate, setFilterExpiryDate] = useState('')
  const [filterCVV, setFilterCVV] = useState('')
  const [isFilterExpanded, setIsFilterExpanded] = useState(false)
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [cards, setCards] = useState<Card[]>([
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
      note: 'Thẻ dùng để add quảng cáo',
      isShared: false,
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
      note: 'Thẻ thanh toán dịch vụ',
      isShared: false,
    },
    {
      id: '3',
      cardNumber: '4333333333339012',
      expiryDate: '08/26',
      cvv: '789',
      cardholderName: 'Lê Văn C',
      status: 'add',
      package: 'Premium',
      note: 'Thẻ mới',
      isShared: false,
    },
    {
      id: '4',
      cardNumber: '5444444444443456',
      expiryDate: '03/23',
      cvv: '012',
      cardholderName: 'Phạm Thị D',
      status: 'payment',
      package: 'Basic',
      note: 'Thẻ hết hạn',
      isShared: false,
    },
    {
      id: '5',
      cardNumber: '4555555555557890',
      expiryDate: '06/25',
      cvv: '345',
      cardholderName: 'Hoàng Văn E',
      status: 'add',
      package: 'VIP',
      scheduledType: 'date',
      scheduledValue: '2025-01-15',
      note: 'Thẻ VIP',
      isShared: false,
    },
    {
      id: '6',
      cardNumber: '4111888888881234',
      expiryDate: '09/26',
      cvv: '678',
      cardholderName: 'Võ Thị F',
      status: 'add',
      package: 'Premium',
      scheduledType: 'time',
      scheduledValue: '09:00',
      note: 'Thẻ dùng cho chiến dịch mới',
      isShared: false,
    },
    {
      id: '7',
      cardNumber: '5222999999995678',
      expiryDate: '11/24',
      cvv: '901',
      cardholderName: 'Đặng Văn G',
      status: 'payment',
      package: 'Basic',
      note: 'Thẻ thanh toán hàng tháng',
      isShared: false,
    },
    {
      id: '8',
      cardNumber: '4333777777779012',
      expiryDate: '05/27',
      cvv: '234',
      cardholderName: 'Bùi Thị H',
      status: 'add',
      package: 'Premium',
      scheduledType: 'date',
      scheduledValue: '2025-02-20',
      note: 'Thẻ backup',
      isShared: false,
    },
    {
      id: '9',
      cardNumber: '5444666666663456',
      expiryDate: '07/25',
      cvv: '567',
      cardholderName: 'Ngô Văn I',
      status: 'payment',
      package: 'VIP',
      scheduledType: 'time',
      scheduledValue: '16:45',
      note: 'Thẻ VIP thanh toán',
      isShared: false,
    },
    {
      id: '10',
      cardNumber: '4555123456789012',
      expiryDate: '12/26',
      cvv: '890',
      cardholderName: 'Lý Thị K',
      status: 'add',
      package: 'Basic',
      note: 'Thẻ test',
      isShared: false,
    },
    {
      id: '11',
      cardNumber: '4111567890123456',
      expiryDate: '04/25',
      cvv: '123',
      cardholderName: 'Đỗ Văn L',
      status: 'add',
      package: 'Premium',
      scheduledType: 'date',
      scheduledValue: '2025-03-10',
      note: 'Thẻ dự phòng',
      isShared: false,
    },
    {
      id: '12',
      cardNumber: '5222345678901234',
      expiryDate: '01/24',
      cvv: '456',
      cardholderName: 'Phan Thị M',
      status: 'payment',
      package: 'Basic',
      scheduledType: 'time',
      scheduledValue: '11:30',
      note: 'Thẻ thanh toán định kỳ',
      isShared: false,
    },
  ])

  // Get unique packages for filter
  const uniquePackages = useMemo(() => {
    return Array.from(new Set(cards.map(card => card.package).filter(Boolean))) as string[]
  }, [cards])
  
  const filteredCards = useMemo(() => {
    return cards.filter(card => {
      if (filterStatus !== 'all' && card.status !== filterStatus) return false
      if (filterPackage !== 'all' && card.package !== filterPackage) return false
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesCardNumber = card.cardNumber.toLowerCase().includes(query)
        const matchesName = card.cardholderName.toLowerCase().includes(query)
        const matchesNote = card.note?.toLowerCase().includes(query)
        if (!matchesCardNumber && !matchesName && !matchesNote) return false
      }
      if (filterCardPrefix && !card.cardNumber.startsWith(filterCardPrefix)) return false
      if (filterCardSuffix && !card.cardNumber.endsWith(filterCardSuffix)) return false
      if (filterExpiryDate && card.expiryDate !== filterExpiryDate) return false
      if (filterCVV && card.cvv !== filterCVV) return false
      return true
    })
  }, [cards, filterStatus, filterPackage, searchQuery, filterCardPrefix, filterCardSuffix, filterExpiryDate, filterCVV])

  const isAllSelected = filteredCards.length > 0 && filteredCards.every(card => selectedIds.has(card.id))
  const isIndeterminate = selectedIds.size > 0 && selectedIds.size < filteredCards.length

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(filteredCards.map(card => card.id)))
    } else {
      setSelectedIds(new Set())
    }
  }

  const handleSelectOne = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedIds)
    if (checked) {
      newSelected.add(id)
    } else {
      newSelected.delete(id)
    }
    setSelectedIds(newSelected)
  }

  const maskCardNumber = (cardNumber: string): string => {
    if (cardNumber.length < 8) return cardNumber
    const first4 = cardNumber.slice(0, 4)
    const last4 = cardNumber.slice(-4)
    return `${first4} **** **** ${last4}`
  }

  const formatCardNumber = (cardNumber: string): string => {
    // Format: 4111 1111 1111 1234
    return cardNumber.replace(/(.{4})/g, '$1 ').trim()
  }

  const handleCopy = async (text: string, field: string) => {
    const success = await copyToClipboard(text)
    if (success) {
      // TODO: Show toast notification
      console.log(`Copied ${field}: ${text}`)
    }
  }

  const handleCopyQuick = async (card: Card) => {
    const parts = [
      card.cardNumber,
      card.expiryDate,
      card.cvv,
      card.cardholderName,
      card.package || '',
      card.status === 'add' ? 'Add' : 'Thanh toán',
      card.scheduledValue ? `${card.scheduledType === 'date' ? 'Ngày' : 'Giờ'} ${card.scheduledValue}` : '',
      card.note || '',
    ]
    const text = parts.join('|')
    const success = await copyToClipboard(text)
    if (success) {
      // TODO: Show toast notification
      console.log('Copied quick card info:', text)
    }
  }

  const handleDelete = async (id: string) => {
    const confirmed = await confirm({
      title: 'Xóa thẻ',
      message: 'Bạn có chắc chắn muốn xóa thẻ này?',
      confirmText: 'Xóa',
      cancelText: 'Hủy',
      variant: 'danger',
    })
    if (confirmed) {
      setCards(cards.filter((card) => card.id !== id))
      showToast('Đã xóa thẻ thành công', 'success')
    }
  }

  const handleCellChange = (id: string, field: string, value: string) => {
    setCards(
      cards.map((card) =>
        card.id === id ? { ...card, [field]: value } : card
      )
    )
    setEditingCell(null)
  }

  const handleViewDetail = (card: Card) => {
    setSelectedCardForDetail(card)
    setIsDetailModalOpen(true)
  }

  const handleQuickAdd = (cardData: {
    cardNumber: string
    expiryDate: string
    cvv: string
    cardholderName: string
    status: 'add' | 'payment'
    package?: string
  }) => {
    const newCard: Card = {
      id: Date.now().toString(),
      ...cardData,
      isShared: false,
    }
    setCards([...cards, newCard])
  }

  const handleBulkAdd = (cardsData: Array<{
    cardNumber: string
    expiryDate: string
    cvv: string
    cardholderName: string
    status: 'add' | 'payment'
    package?: string
    scheduledType?: 'date' | 'time'
    scheduledValue?: string
    note?: string
  }>) => {
    const newCards: Card[] = cardsData.map((cardData, index) => ({
      id: (Date.now() + index).toString(),
      ...cardData,
      isShared: false,
    }))
    setCards([...cards, ...newCards])
  }

  const getStatusBadge = (status: 'add' | 'payment') => {
    if (status === 'add') {
      return <Badge variant="success">Add</Badge>
    }
    return <Badge variant="info">Thanh toán</Badge>
  }

  const isEditing = (rowId: string, field: string) => {
    return editingCell?.rowId === rowId && editingCell?.field === field
  }

  useEffect(() => {
    setPageTitle('Quản lý thẻ')
    setPageDescription('Quản lý và chia sẻ thẻ của bạn')
    setPageActions(undefined)
    setFilters(
      <div className="space-y-2">
        {/* First row: Search and dropdowns */}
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
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value as 'all' | 'add' | 'payment')}
            className="px-2.5 py-1.5 h-8 text-xs border border-border-tertiary rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="all">Tất cả trạng thái</option>
            <option value="add">Add</option>
            <option value="payment">Thanh toán</option>
          </select>
          <select
            value={filterPackage}
            onChange={(e) => setFilterPackage(e.target.value)}
            className="px-2.5 py-1.5 h-8 text-xs border border-border-tertiary rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          >
            <option value="all">Tất cả gói</option>
            {uniquePackages.map(pkg => (
              <option key={pkg} value={pkg}>{pkg}</option>
            ))}
          </select>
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
            <Button variant="secondary" size="sm" onClick={() => setIsBulkAddModalOpen(true)}>
              <PlusIcon size={16} className="mr-1" />
              Add nhanh
            </Button>
            <Button variant="primary" size="sm" onClick={() => setIsQuickAddModalOpen(true)}>
              <PlusIcon size={16} className="mr-1" />
              Thêm thẻ
            </Button>
          </div>
        </div>
        {/* Second row: Card filters (collapsible) */}
        {isFilterExpanded && (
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
  }, [setPageTitle, setPageDescription, setPageActions, setFilters, showAllInfo, filterStatus, filterPackage, searchQuery, filterCardPrefix, filterCardSuffix, filterExpiryDate, filterCVV, isFilterExpanded, uniquePackages])

  const handleBulkDelete = async () => {
    const confirmed = await confirm({
      title: 'Xóa nhiều thẻ',
      message: `Bạn có chắc chắn muốn xóa ${selectedIds.size} thẻ đã chọn?`,
      confirmText: 'Xóa',
      cancelText: 'Hủy',
      variant: 'danger',
    })
    if (confirmed) {
      setCards(cards.filter(card => !selectedIds.has(card.id)))
      setSelectedIds(new Set())
      showToast(`Đã xóa ${selectedIds.size} thẻ thành công`, 'success')
    }
  }

  const handleBulkCopy = async () => {
    const selectedCards = cards.filter(card => selectedIds.has(card.id))
    const textToCopy = selectedCards.map(card => 
      `${card.cardNumber}|${card.expiryDate}|${card.cvv}|${card.cardholderName}`
    ).join('\n')
    const success = await copyToClipboard(textToCopy)
    if (success) {
      // TODO: Show toast
      console.log('Copied bulk cards')
    }
  }

  const handleAddToThreshold = (cardId?: string) => {
    if (cardId) {
      setSelectedCardIdsForMail(new Set([cardId]))
    } else {
      setSelectedCardIdsForMail(new Set(selectedIds))
    }
    setSelectMailType('threshold')
    setIsSelectMailModalOpen(true)
  }

  const handleAddTo533 = (cardId?: string) => {
    if (cardId) {
      setSelectedCardIdsForMail(new Set([cardId]))
    } else {
      setSelectedCardIdsForMail(new Set(selectedIds))
    }
    setSelectMailType('533')
    setIsSelectMailModalOpen(true)
  }

  const handleMailSelected = (mailId: string) => {
    const selectedCards = cards.filter(card => selectedCardIdsForMail.has(card.id))
    const mail = availableMails.find(m => m.id === mailId)
    
    if (mail && selectMailType) {
      // TODO: Implement add cards to threshold or 533
      console.log(`Add ${selectedCards.length} cards to ${selectMailType === 'threshold' ? 'Ngưỡng' : '533'} with mail:`, mail.email)
      // TODO: Show success toast
      setSelectedCardIdsForMail(new Set())
      setSelectMailType(null)
    }
  }

  return (
    <DashboardLayout>
      <div className="w-full">
        {/* Bulk Actions Toolbar - Gmail style */}
        {selectedIds.size > 0 && (
          <div className="bg-primary/10 border border-primary/20 rounded-xl px-4 py-3 mb-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-text-primary">
                Đã chọn {selectedIds.size} thẻ
              </span>
              <div className="h-4 w-px bg-border-tertiary" />
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleBulkCopy}
                  className="text-xs"
                >
                  <CopyIcon size={14} className="mr-1.5" />
                  Copy
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleAddToThreshold()}
                  className="text-xs"
                >
                  <DatabaseIcon size={14} className="mr-1.5" />
                  Add vào Ngưỡng
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={() => handleAddTo533()}
                  className="text-xs"
                >
                  <DatabaseIcon size={14} className="mr-1.5" />
                  Add vào 533
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={handleBulkDelete}
                  className="text-xs"
                >
                  <TrashIcon size={14} className="mr-1.5" />
                  Xóa
                </Button>
              </div>
            </div>
            <button
              onClick={() => setSelectedIds(new Set())}
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              Bỏ chọn
            </button>
          </div>
        )}

        {/* Table */}
        {filteredCards.length === 0 ? (
          <div className="bg-white border border-border-tertiary rounded-xl">
            <EmptyState
              icon={<CardIcon size={64} />}
              title="Chưa có thẻ"
              description="Bắt đầu bằng cách thêm thẻ đầu tiên"
              actionLabel="Thêm thẻ"
              onAction={() => {}}
            />
          </div>
        ) : (
          <div className="bg-white border border-border-tertiary rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto overflow-y-visible">
              <table className="w-full">
                <thead className="bg-background-secondary border-b border-border-tertiary">
                  <tr>
                    <th className="px-3 py-2 text-center text-xs font-medium uppercase tracking-wider text-text-secondary w-[3%]">
                      <Checkbox
                        checked={isAllSelected}
                        ref={(input) => {
                          if (input) input.indeterminate = isIndeterminate
                        }}
                        onChange={(e) => handleSelectAll(e.target.checked)}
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
                      Gói bắn được
                    </th>
                    <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[10%]">
                      Trạng thái
                    </th>
                    <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[12%]">
                      Hẹn giờ
                    </th>
                    <th className="px-3 py-2 text-left text-xs font-medium uppercase tracking-wider text-text-secondary w-[15%]">
                      Ghi chú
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
                          checked={selectedIds.has(card.id)}
                          onChange={(e) => handleSelectOne(card.id, e.target.checked)}
                          className="justify-center"
                        />
                      </td>
                      <td className="px-3 py-1.5 whitespace-nowrap">
                        <span
                          className="text-xs font-mono font-medium text-text-primary cursor-pointer hover:text-primary inline-block min-w-[140px]"
                          onClick={() => handleCopy(card.cardNumber, 'Số thẻ')}
                          title="Click để copy"
                        >
                          {showAllInfo || hoveredRow === card.id ? formatCardNumber(card.cardNumber) : maskCardNumber(card.cardNumber)}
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
                        <span
                          className="text-xs text-text-primary cursor-pointer hover:text-primary"
                          onClick={() => handleCopy(card.cardholderName, 'Tên chủ thẻ')}
                          title="Click để copy"
                        >
                          {card.cardholderName}
                        </span>
                      </td>
                      <td className="px-3 py-1.5 whitespace-nowrap">
                        <Dropdown
                          align="left"
                          trigger={
                            <span
                              className="inline-flex items-center px-2 h-5 rounded-full text-[11px] cursor-pointer bg-background-tertiary text-text-primary hover:bg-primary-light hover:text-primary transition-apple"
                              title="Chọn gói bắn"
                            >
                              {card.package || 'Không có'}
                            </span>
                          }
                          header={
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-medium text-text-secondary uppercase tracking-wide">
                                Gói bắn
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  className="w-4 h-4 flex items-center justify-center rounded hover:bg-background-tertiary text-text-secondary hover:text-text-primary"
                                  title="Thêm gói mới (sẽ hỗ trợ sau)"
                                  onClick={() => {
                                    showToast('Tính năng thêm gói mới sẽ được triển khai sau.', 'info')
                                  }}
                                >
                                  <PlusIcon size={10} />
                                </button>
                                <button
                                  type="button"
                                  className="w-4 h-4 flex items-center justify-center rounded hover:bg-background-tertiary text-text-secondary hover:text-text-primary"
                                  title="Quản lý gói (sẽ hỗ trợ sau)"
                                  onClick={() => {
                                    showToast('Tính năng quản lý gói sẽ được triển khai sau.', 'info')
                                  }}
                                >
                                  <EditIcon size={10} />
                                </button>
                              </div>
                            </div>
                          }
                          items={[
                            { label: 'Không có', onClick: () => handleCellChange(card.id, 'package', '') },
                            { label: 'Premium', onClick: () => handleCellChange(card.id, 'package', 'Premium') },
                            { label: 'Standard', onClick: () => handleCellChange(card.id, 'package', 'Standard') },
                            { label: 'Basic', onClick: () => handleCellChange(card.id, 'package', 'Basic') },
                            { label: 'Free', onClick: () => handleCellChange(card.id, 'package', 'Free') },
                          ]}
                        />
                      </td>
                      <td className="px-3 py-1.5 whitespace-nowrap">
                        <Dropdown
                          align="left"
                          trigger={
                            <button
                              type="button"
                              className="cursor-pointer"
                              title="Chọn trạng thái"
                            >
                              {getStatusBadge(card.status)}
                            </button>
                          }
                          header={
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-medium text-text-secondary uppercase tracking-wide">
                                Trạng thái
                              </span>
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  className="w-4 h-4 flex items-center justify-center rounded hover:bg-background-tertiary text-text-secondary hover:text-text-primary"
                                  title="Thêm trạng thái (sẽ hỗ trợ sau)"
                                  onClick={() => {
                                    showToast('Tính năng thêm trạng thái sẽ được triển khai sau.', 'info')
                                  }}
                                >
                                  <PlusIcon size={10} />
                                </button>
                                <button
                                  type="button"
                                  className="w-4 h-4 flex items-center justify-center rounded hover:bg-background-tertiary text-text-secondary hover:text-text-primary"
                                  title="Quản lý trạng thái (sẽ hỗ trợ sau)"
                                  onClick={() => {
                                    showToast('Tính năng quản lý trạng thái sẽ được triển khai sau.', 'info')
                                  }}
                                >
                                  <EditIcon size={10} />
                                </button>
                              </div>
                            </div>
                          }
                          items={[
                            { label: 'Add', onClick: () => handleCellChange(card.id, 'status', 'add') },
                            { label: 'Thanh toán', onClick: () => handleCellChange(card.id, 'status', 'payment') },
                          ]}
                        />
                      </td>
                      <td className="px-3 py-1.5 whitespace-nowrap">
                        {isEditing(card.id, 'scheduledValue') ? (
                          <input
                            type="text"
                            defaultValue={card.scheduledValue || ''}
                            className="w-full px-2 py-0.5 text-xs border border-primary rounded focus:outline-none focus:ring-1 focus:ring-primary"
                            onBlur={(e) => handleCellChange(card.id, 'scheduledValue', e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleCellChange(card.id, 'scheduledValue', e.currentTarget.value)
                              } else if (e.key === 'Escape') {
                                setEditingCell(null)
                              }
                            }}
                            autoFocus
                          />
                        ) : (
                          <span
                            className="text-xs text-text-secondary cursor-pointer hover:text-primary"
                            onClick={() => setEditingCell({ rowId: card.id, field: 'scheduledValue' })}
                            title="Click để chỉnh sửa"
                          >
                            {card.scheduledValue
                              ? `${card.scheduledType === 'date' ? 'Ngày' : 'Giờ'} ${card.scheduledValue}`
                              : '-'}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-1.5 whitespace-nowrap">
                        {isEditing(card.id, 'note') ? (
                          <input
                            type="text"
                            defaultValue={card.note || ''}
                            className="w-full px-2 py-0.5 text-xs border border-primary rounded focus:outline-none focus:ring-1 focus:ring-primary"
                            onBlur={(e) => handleCellChange(card.id, 'note', e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleCellChange(card.id, 'note', e.currentTarget.value)
                              } else if (e.key === 'Escape') {
                                setEditingCell(null)
                              }
                            }}
                            autoFocus
                          />
                        ) : (
                          <span
                            className="text-xs text-text-secondary cursor-pointer hover:text-primary"
                            onClick={() => setEditingCell({ rowId: card.id, field: 'note' })}
                            title="Click để chỉnh sửa"
                          >
                            {card.note || '-'}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-1.5 whitespace-nowrap text-right relative">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            className="text-primary hover:text-primary-hover text-xs"
                            title="Copy nhanh"
                            onClick={() => handleCopyQuick(card)}
                          >
                            <CopyIcon size={14} />
                          </button>
                          <button
                            className="text-primary hover:text-primary-hover text-xs"
                            title="Xem chi tiết"
                            onClick={() => handleViewDetail(card)}
                          >
                            <EyeIcon size={14} />
                          </button>
                          <div className="relative z-[100]">
                            <Dropdown
                              trigger={
                                <button className="w-6 h-6 flex items-center justify-center rounded hover:bg-background-secondary transition-colors text-text-secondary hover:text-text-primary">
                                  <MoreVerticalIcon size={16} />
                                </button>
                              }
                              items={[
                                {
                                  label: 'Chỉnh sửa',
                                  icon: EditIcon,
                                  onClick: () => {},
                                },
                                {
                                  label: 'Add vào Ngưỡng',
                                  icon: DatabaseIcon,
                                  onClick: () => handleAddToThreshold(card.id),
                                },
                                {
                                  label: 'Add vào 533',
                                  icon: DatabaseIcon,
                                  onClick: () => handleAddTo533(card.id),
                                },
                                {
                                  label: 'Xóa',
                                  icon: TrashIcon,
                                  onClick: () => handleDelete(card.id),
                                  danger: true,
                                },
                              ]}
                            />
                          </div>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modals */}
        <CardDetailModal
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false)
            setSelectedCardForDetail(null)
          }}
          card={selectedCardForDetail}
          onEdit={() => {
            setIsDetailModalOpen(false)
            // TODO: Open edit modal
          }}
          onDelete={() => {
            if (selectedCardForDetail) {
              handleDelete(selectedCardForDetail.id)
              setIsDetailModalOpen(false)
            }
          }}
        />
        <QuickAddCardModal
          isOpen={isQuickAddModalOpen}
          onClose={() => setIsQuickAddModalOpen(false)}
          onAdd={handleQuickAdd}
        />
        <BulkAddCardModal
          isOpen={isBulkAddModalOpen}
          onClose={() => setIsBulkAddModalOpen(false)}
          onAdd={handleBulkAdd}
        />
        <SelectMailModal
          isOpen={isSelectMailModalOpen}
          onClose={() => {
            setIsSelectMailModalOpen(false)
            setSelectMailType(null)
            setSelectedCardIdsForMail(new Set())
          }}
          onSelect={handleMailSelected}
          mails={availableMails}
          title={selectMailType === 'threshold' ? 'Chọn mail để add vào Ngưỡng' : 'Chọn mail để add vào 533'}
        />
      </div>
    </DashboardLayout>
  )
}

export default Cards
