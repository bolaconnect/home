import React, { useState, useEffect, useMemo } from 'react'
import DashboardLayout from '../../../components/layout/DashboardLayout'
import { usePage } from '../../../contexts/PageContext'
import Button from '../../../components/ui/Button'
import Badge from '../../../components/ui/Badge'
import Dropdown from '../../../components/ui/Dropdown'
import EmptyState from '../../../components/ui/EmptyState'
import Checkbox from '../../../components/ui/Checkbox'
import MailDetailModal from './components/MailDetailModal'
import QuickAddMailModal from './components/QuickAddMailModal'
import BulkAddMailModal from './components/BulkAddMailModal'
import TwoFactorCode from '../../../components/ui/TwoFactorCode'
import { PlusIcon, EditIcon, TrashIcon, MoreVerticalIcon, MailIcon, EyeIcon, EyeOffIcon, CopyIcon, SearchIcon } from '../../../components/icons'
import { copyToClipboard } from '../../../utils/copyToClipboard'

interface Mail {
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
  isShared?: boolean
}

const Mails: React.FC = () => {
  const { setPageTitle, setPageDescription, setPageActions, setFilters } = usePage()
  const [hoveredRow, setHoveredRow] = useState<string | null>(null)
  const [editingCell, setEditingCell] = useState<{ rowId: string; field: string } | null>(null)
  const [isDetailModalOpen, setIsDetailModalOpen] = useState(false)
  const [selectedMailForDetail, setSelectedMailForDetail] = useState<Mail | null>(null)
  const [isQuickAddModalOpen, setIsQuickAddModalOpen] = useState(false)
  const [isBulkAddModalOpen, setIsBulkAddModalOpen] = useState(false)
  const [showAllInfo, setShowAllInfo] = useState(false)
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive' | 'suspended'>('all')
  const [filterPackage, setFilterPackage] = useState<string>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [mails, setMails] = useState<Mail[]>([
    {
      id: '1',
      email: 'example@gmail.com',
      password: 'password123',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'recovery@example.com',
      package: 'Premium',
      status: 'active',
      scheduledType: 'date',
      scheduledValue: '2024-12-31',
      note: 'Mail chính',
      isShared: false,
    },
    {
      id: '2',
      email: 'testuser@yahoo.com',
      password: 'securepass456',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'backup@example.com',
      package: 'Basic',
      status: 'active',
      scheduledType: 'time',
      scheduledValue: '10:00',
      note: 'Mail phụ',
      isShared: false,
    },
    {
      id: '3',
      email: 'admin@outlook.com',
      password: 'admin789',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'admin.recovery@example.com',
      package: 'Premium',
      status: 'inactive',
      note: 'Mail admin',
      isShared: false,
    },
    {
      id: '4',
      email: 'support@hotmail.com',
      password: 'support2024',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'support.backup@example.com',
      package: 'Basic',
      status: 'suspended',
      note: 'Mail bị khóa',
      isShared: false,
    },
    {
      id: '5',
      email: 'vip@protonmail.com',
      password: 'vipsecure123',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'vip.recovery@example.com',
      package: 'VIP',
      status: 'active',
      scheduledType: 'date',
      scheduledValue: '2025-01-15',
      note: 'Mail VIP',
      isShared: false,
    },
    {
      id: '6',
      email: 'marketing@gmail.com',
      password: 'marketing456',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'marketing.backup@example.com',
      package: 'Premium',
      status: 'active',
      scheduledType: 'time',
      scheduledValue: '09:00',
      note: 'Mail marketing',
      isShared: false,
    },
    {
      id: '7',
      email: 'sales@yahoo.com',
      password: 'sales789',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'sales.recovery@example.com',
      package: 'Basic',
      status: 'active',
      note: 'Mail bán hàng',
      isShared: false,
    },
    {
      id: '8',
      email: 'customer@outlook.com',
      password: 'customer123',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'customer.backup@example.com',
      package: 'Premium',
      status: 'inactive',
      scheduledType: 'date',
      scheduledValue: '2025-02-20',
      note: 'Mail khách hàng',
      isShared: false,
    },
    {
      id: '9',
      email: 'finance@hotmail.com',
      password: 'finance456',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'finance.recovery@example.com',
      package: 'VIP',
      status: 'active',
      scheduledType: 'time',
      scheduledValue: '16:45',
      note: 'Mail tài chính',
      isShared: false,
    },
    {
      id: '10',
      email: 'hr@gmail.com',
      password: 'hr789',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'hr.backup@example.com',
      package: 'Basic',
      status: 'active',
      note: 'Mail nhân sự',
      isShared: false,
    },
    {
      id: '11',
      email: 'tech@protonmail.com',
      password: 'tech2024',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'tech.recovery@example.com',
      package: 'Premium',
      status: 'active',
      scheduledType: 'date',
      scheduledValue: '2025-03-10',
      note: 'Mail kỹ thuật',
      isShared: false,
    },
    {
      id: '12',
      email: 'info@yahoo.com',
      password: 'info123',
      twoFactorSecret: 'esievpkr3c6cf7ju6o5sgjby7p7ahhsy',
      recoveryEmail: 'info.backup@example.com',
      package: 'Basic',
      status: 'suspended',
      scheduledType: 'time',
      scheduledValue: '11:30',
      note: 'Mail thông tin',
      isShared: false,
    },
  ])

  const maskPassword = (password: string): string => {
    return '•'.repeat(password.length)
  }

  const getMaskedPassword = (password: string, isHovered: boolean): string => {
    if (isHovered) return password
    // Tạo mask với độ dài cố định để không bị nhảy
    const maxLength = Math.max(password.length, 12)
    return '•'.repeat(maxLength)
  }

  const handleCopy = async (text: string, field: string) => {
    const success = await copyToClipboard(text)
    if (success) {
      // TODO: Show toast notification
      console.log(`Copied ${field}: ${text}`)
    }
  }

  const handleCopyQuick = async (mail: Mail) => {
    const parts = [
      mail.email,
      mail.password,
      mail.twoFactorSecret || '',
      mail.package || '',
      mail.status === 'active' ? 'Active' : mail.status === 'suspended' ? 'Suspended' : 'Inactive',
      mail.scheduledValue ? `${mail.scheduledType === 'date' ? 'Ngày' : 'Giờ'} ${mail.scheduledValue}` : '',
      mail.note || '',
    ]
    const text = parts.join('  ') // 2 dấu cách
    const success = await copyToClipboard(text)
    if (success) {
      // TODO: Show toast notification
      console.log('Copied quick mail info:', text)
    }
  }

  const handleDelete = (id: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa mail này?')) {
      setMails(mails.filter((mail) => mail.id !== id))
    }
  }

  const handleCellChange = (id: string, field: string, value: string) => {
    setMails(
      mails.map((mail) =>
        mail.id === id ? { ...mail, [field]: value } : mail
      )
    )
    setEditingCell(null)
  }

  const handleViewDetail = (mail: Mail) => {
    setSelectedMailForDetail(mail)
    setIsDetailModalOpen(true)
  }

  const handleQuickAdd = (mailData: {
    email: string
    password: string
    twoFactorSecret?: string
    status: 'active' | 'inactive' | 'suspended'
    package?: string
  }) => {
    const newMail: Mail = {
      id: Date.now().toString(),
      ...mailData,
      isShared: false,
    }
    setMails([...mails, newMail])
  }

  const handleBulkAdd = (mailsData: Array<{
    email: string
    password: string
    twoFactorSecret?: string
    status: 'active' | 'inactive' | 'suspended'
    package?: string
    scheduledType?: 'date' | 'time'
    scheduledValue?: string
    note?: string
  }>) => {
    const newMails: Mail[] = mailsData.map((mailData, index) => ({
      id: (Date.now() + index).toString(),
      ...mailData,
      isShared: false,
    }))
    setMails([...mails, ...newMails])
  }

  const getStatusBadge = (status: 'active' | 'inactive' | 'suspended') => {
    if (status === 'active') {
      return <Badge variant="success" dot>Active</Badge>
    }
    if (status === 'suspended') {
      return <Badge variant="error" dot>Suspended</Badge>
    }
    return <Badge variant="default" dot>Inactive</Badge>
  }

  const isEditing = (rowId: string, field: string) => {
    return editingCell?.rowId === rowId && editingCell?.field === field
  }

  // Get unique packages for filter
  const uniquePackages = useMemo(() => {
    return Array.from(new Set(mails.map(mail => mail.package).filter(Boolean))) as string[]
  }, [mails])
  
  const filteredMails = useMemo(() => {
    return mails.filter(mail => {
      if (filterStatus !== 'all' && mail.status !== filterStatus) return false
      if (filterPackage !== 'all' && mail.package !== filterPackage) return false
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesEmail = mail.email.toLowerCase().includes(query)
        const matchesNote = mail.note?.toLowerCase().includes(query)
        if (!matchesEmail && !matchesNote) return false
      }
      return true
    })
  }, [mails, filterStatus, filterPackage, searchQuery])

  const isAllSelected = filteredMails.length > 0 && filteredMails.every(mail => selectedIds.has(mail.id))
  const isIndeterminate = selectedIds.size > 0 && selectedIds.size < filteredMails.length

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(filteredMails.map(mail => mail.id)))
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

  useEffect(() => {
    setPageTitle('Quản lý mail')
    setPageDescription('Quản lý và chia sẻ mail của bạn')
    setPageActions(undefined)
    setFilters(
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <SearchIcon
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
          />
          <input
            type="text"
            placeholder="Tìm kiếm email, ghi chú..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-10 pr-3 text-sm bg-white border border-border-tertiary rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as 'all' | 'active' | 'inactive' | 'suspended')}
          className="px-3 py-1.5 text-sm border border-border-tertiary rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
          <option value="suspended">Suspended</option>
        </select>
        <select
          value={filterPackage}
          onChange={(e) => setFilterPackage(e.target.value)}
          className="px-3 py-1.5 text-sm border border-border-tertiary rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        >
          <option value="all">Tất cả gói</option>
          {uniquePackages.map(pkg => (
            <option key={pkg} value={pkg}>{pkg}</option>
          ))}
        </select>
        <div className="flex items-center gap-2 ml-auto">
          <button
            onClick={() => setShowAllInfo(!showAllInfo)}
            className={`flex items-center justify-center w-9 h-9 rounded-lg transition-colors ${
              showAllInfo
                ? 'bg-primary text-white hover:bg-primary-hover'
                : 'bg-background-tertiary text-text-primary hover:bg-background-secondary'
            }`}
            title={showAllInfo ? 'Ẩn thông tin' : 'Hiện tất cả thông tin'}
          >
            {showAllInfo ? <EyeOffIcon size={18} /> : <EyeIcon size={18} />}
          </button>
          <Button variant="secondary" size="sm" onClick={() => setIsBulkAddModalOpen(true)}>
            <PlusIcon size={18} className="mr-1.5" />
            Add nhanh
          </Button>
          <Button variant="primary" size="sm" onClick={() => setIsQuickAddModalOpen(true)}>
            <PlusIcon size={18} className="mr-1.5" />
            Thêm mail
          </Button>
        </div>
      </div>
    )
    return () => {
      setPageTitle('Dashboard')
      setPageDescription(undefined)
      setPageActions(undefined)
      setFilters(undefined)
    }
  }, [setPageTitle, setPageDescription, setPageActions, setFilters, showAllInfo, filterStatus, filterPackage, searchQuery, uniquePackages])

  const handleBulkDelete = () => {
    if (window.confirm(`Bạn có chắc chắn muốn xóa ${selectedIds.size} mail đã chọn?`)) {
      setMails(mails.filter(mail => !selectedIds.has(mail.id)))
      setSelectedIds(new Set())
    }
  }

  const handleBulkCopy = async () => {
    const selectedMails = mails.filter(mail => selectedIds.has(mail.id))
    const textToCopy = selectedMails.map(mail => 
      `${mail.email}  ${mail.password}  ${mail.twoFactorSecret || ''}`
    ).join('\n')
    const success = await copyToClipboard(textToCopy)
    if (success) {
      // TODO: Show toast
      console.log('Copied bulk mails')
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
                Đã chọn {selectedIds.size} mail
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
        {filteredMails.length === 0 ? (
          <div className="bg-white border border-border-tertiary rounded-xl">
            <EmptyState
              icon={<MailIcon size={64} />}
              title="Chưa có mail"
              description="Bắt đầu bằng cách thêm mail đầu tiên"
              actionLabel="Thêm mail"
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
                      Gói bắn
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
                  {filteredMails.map((mail) => (
                    <tr
                      key={mail.id}
                      className="h-8 hover:bg-background-secondary transition-colors"
                      onMouseEnter={() => setHoveredRow(mail.id)}
                      onMouseLeave={() => setHoveredRow(null)}
                    >
                      <td className="px-3 py-1.5 whitespace-nowrap text-center">
                        <Checkbox
                          checked={selectedIds.has(mail.id)}
                          onChange={(e) => handleSelectOne(mail.id, e.target.checked)}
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
                        <Dropdown
                          align="left"
                          trigger={
                            <span
                              className="inline-flex items-center px-2 h-5 rounded-full text-[11px] cursor-pointer bg-background-tertiary text-text-primary hover:bg-primary-light hover:text-primary transition-apple"
                              title="Chọn gói bắn"
                            >
                              {mail.package || 'Không có'}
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
                                    alert('Tính năng thêm gói mới sẽ được triển khai sau.')
                                  }}
                                >
                                  <PlusIcon size={10} />
                                </button>
                                <button
                                  type="button"
                                  className="w-4 h-4 flex items-center justify-center rounded hover:bg-background-tertiary text-text-secondary hover:text-text-primary"
                                  title="Quản lý gói (sẽ hỗ trợ sau)"
                                  onClick={() => {
                                    alert('Tính năng quản lý gói sẽ được triển khai sau.')
                                  }}
                                >
                                  <EditIcon size={10} />
                                </button>
                              </div>
                            </div>
                          }
                          items={[
                            { label: 'Không có', onClick: () => handleCellChange(mail.id, 'package', '') },
                            { label: 'Premium', onClick: () => handleCellChange(mail.id, 'package', 'Premium') },
                            { label: 'Standard', onClick: () => handleCellChange(mail.id, 'package', 'Standard') },
                            { label: 'Basic', onClick: () => handleCellChange(mail.id, 'package', 'Basic') },
                            { label: 'Free', onClick: () => handleCellChange(mail.id, 'package', 'Free') },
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
                              {getStatusBadge(mail.status)}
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
                                    alert('Tính năng thêm trạng thái sẽ được triển khai sau.')
                                  }}
                                >
                                  <PlusIcon size={10} />
                                </button>
                                <button
                                  type="button"
                                  className="w-4 h-4 flex items-center justify-center rounded hover:bg-background-tertiary text-text-secondary hover:text-text-primary"
                                  title="Quản lý trạng thái (sẽ hỗ trợ sau)"
                                  onClick={() => {
                                    alert('Tính năng quản lý trạng thái sẽ được triển khai sau.')
                                  }}
                                >
                                  <EditIcon size={10} />
                                </button>
                              </div>
                            </div>
                          }
                          items={[
                            { label: 'Active', onClick: () => handleCellChange(mail.id, 'status', 'active') },
                            { label: 'Inactive', onClick: () => handleCellChange(mail.id, 'status', 'inactive') },
                            { label: 'Suspended', onClick: () => handleCellChange(mail.id, 'status', 'suspended') },
                          ]}
                        />
                      </td>
                      <td className="px-3 py-1.5 whitespace-nowrap">
                        {isEditing(mail.id, 'scheduledValue') ? (
                          <input
                            type="text"
                            defaultValue={mail.scheduledValue || ''}
                            className="w-full px-2 py-0.5 text-xs border border-primary rounded focus:outline-none focus:ring-1 focus:ring-primary"
                            onBlur={(e) => handleCellChange(mail.id, 'scheduledValue', e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleCellChange(mail.id, 'scheduledValue', e.currentTarget.value)
                              } else if (e.key === 'Escape') {
                                setEditingCell(null)
                              }
                            }}
                            autoFocus
                          />
                        ) : (
                          <span
                            className="text-xs text-text-secondary cursor-pointer hover:text-primary"
                            onClick={() => setEditingCell({ rowId: mail.id, field: 'scheduledValue' })}
                            title="Click để chỉnh sửa"
                          >
                            {mail.scheduledValue
                              ? `${mail.scheduledType === 'date' ? 'Ngày' : 'Giờ'} ${mail.scheduledValue}`
                              : '-'}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-1.5 whitespace-nowrap">
                        {isEditing(mail.id, 'note') ? (
                          <input
                            type="text"
                            defaultValue={mail.note || ''}
                            className="w-full px-2 py-0.5 text-xs border border-primary rounded focus:outline-none focus:ring-1 focus:ring-primary"
                            onBlur={(e) => handleCellChange(mail.id, 'note', e.target.value)}
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') {
                                handleCellChange(mail.id, 'note', e.currentTarget.value)
                              } else if (e.key === 'Escape') {
                                setEditingCell(null)
                              }
                            }}
                            autoFocus
                          />
                        ) : (
                          <span
                            className="text-xs text-text-secondary cursor-pointer hover:text-primary"
                            onClick={() => setEditingCell({ rowId: mail.id, field: 'note' })}
                            title="Click để chỉnh sửa"
                          >
                            {mail.note || '-'}
                          </span>
                        )}
                      </td>
                      <td className="px-3 py-1.5 whitespace-nowrap text-right relative">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            className="text-primary hover:text-primary-hover text-xs"
                            title="Copy nhanh"
                            onClick={() => handleCopyQuick(mail)}
                          >
                            <CopyIcon size={14} />
                          </button>
                          <button
                            className="text-primary hover:text-primary-hover text-xs"
                            title="Xem chi tiết"
                            onClick={() => handleViewDetail(mail)}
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
                                  label: 'Xóa',
                                  icon: TrashIcon,
                                  onClick: () => handleDelete(mail.id),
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
        <MailDetailModal
          isOpen={isDetailModalOpen}
          onClose={() => {
            setIsDetailModalOpen(false)
            setSelectedMailForDetail(null)
          }}
          mail={selectedMailForDetail}
          onEdit={() => {
            setIsDetailModalOpen(false)
            // TODO: Open edit modal
          }}
          onDelete={() => {
            if (selectedMailForDetail) {
              handleDelete(selectedMailForDetail.id)
              setIsDetailModalOpen(false)
            }
          }}
        />
        <QuickAddMailModal
          isOpen={isQuickAddModalOpen}
          onClose={() => setIsQuickAddModalOpen(false)}
          onAdd={handleQuickAdd}
        />
        <BulkAddMailModal
          isOpen={isBulkAddModalOpen}
          onClose={() => setIsBulkAddModalOpen(false)}
          onAdd={handleBulkAdd}
        />
      </div>
    </DashboardLayout>
  )
}

export default Mails
