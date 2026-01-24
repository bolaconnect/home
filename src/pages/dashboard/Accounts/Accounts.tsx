import React, { useState } from 'react'
import DashboardLayout from '../../../components/layout/DashboardLayout'
import Button from '../../../components/ui/Button'
import Badge from '../../../components/ui/Badge'
import Dropdown from '../../../components/ui/Dropdown'
import EmptyState from '../../../components/ui/EmptyState'
import CreateAccountModal from './components/CreateAccountModal'
import EditAccountModal from './components/EditAccountModal'
import { PlusIcon, EditIcon, TrashIcon, LockIcon, MoreVerticalIcon, AccountIcon } from '../../../components/icons'

interface Account {
  id: string
  username: string
  email?: string
  role: 'manager' | 'employee'
  status: 'active' | 'inactive'
  createdAt: string
}

const Accounts: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'manager' | 'employee'>('manager')
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedAccount, setSelectedAccount] = useState<Account | null>(null)
  const [accounts, setAccounts] = useState<Account[]>([
    // Mock data
    {
      id: '1',
      username: 'admin',
      email: 'admin@example.com',
      role: 'manager',
      status: 'active',
      createdAt: '2024-01-01',
    },
  ])

  const managers = accounts.filter((acc) => acc.role === 'manager')
  const employees = accounts.filter((acc) => acc.role === 'employee')
  const currentData = activeTab === 'manager' ? managers : employees

  const handleCreateAccount = (data: any) => {
    const newAccount: Account = {
      id: String(accounts.length + 1),
      username: data.username || data.email.split('@')[0],
      email: data.email || undefined,
      role: data.accountType,
      status: 'active',
      createdAt: new Date().toISOString().split('T')[0],
    }
    setAccounts([...accounts, newAccount])
    // TODO: Show success toast
  }

  const handleEditAccount = (data: any) => {
    setAccounts(
      accounts.map((acc) =>
        acc.id === data.id
          ? {
              ...acc,
              email: data.email || acc.email,
              username: data.username || acc.username,
            }
          : acc
      )
    )
    // TODO: Show success toast
  }

  const handleDeleteAccount = (accountId: string) => {
    if (confirm('Bạn có chắc chắn muốn xóa tài khoản này?')) {
      setAccounts(accounts.filter((acc) => acc.id !== accountId))
      // TODO: Show success toast
    }
  }

  const handleResetPassword = (accountId: string) => {
    // TODO: Implement reset password logic
    alert('Tính năng đặt lại mật khẩu sẽ được triển khai')
  }

  const handleEdit = (account: Account) => {
    setSelectedAccount(account)
    setIsEditModalOpen(true)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('vi-VN')
  }

  return (
    <DashboardLayout>
      <div className="w-full">
        {/* Page Header */}
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-[32px] font-semibold text-text-primary mb-2">
              Quản lý tài khoản
            </h1>
            <p className="text-[15px] text-text-secondary">
              Tạo và quản lý tài khoản quản lý và nhân viên
            </p>
          </div>
          <Button
            variant="primary"
            onClick={() => setIsCreateModalOpen(true)}
          >
            <PlusIcon size={20} className="mr-2" />
            Tạo tài khoản
          </Button>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-8 border-b border-border-tertiary mb-6">
          <button
            onClick={() => setActiveTab('manager')}
            className={`h-12 px-1 text-[15px] transition-colors ${
              activeTab === 'manager'
                ? 'text-primary border-b-2 border-primary font-medium'
                : 'text-text-secondary hover:text-text-primary font-normal'
            }`}
          >
            Quản lý ({managers.length})
          </button>
          <button
            onClick={() => setActiveTab('employee')}
            className={`h-12 px-1 text-[15px] transition-colors ${
              activeTab === 'employee'
                ? 'text-primary border-b-2 border-primary font-medium'
                : 'text-text-secondary hover:text-text-primary font-normal'
            }`}
          >
            Nhân viên ({employees.length})
          </button>
        </div>

        {/* Table or Empty State */}
        {currentData.length === 0 ? (
          <div className="bg-white border border-border-tertiary rounded-xl">
            <EmptyState
              icon={<AccountIcon size={64} />}
              title="Chưa có tài khoản"
              description="Bắt đầu bằng cách tạo tài khoản đầu tiên"
              actionLabel="Tạo tài khoản"
              onAction={() => setIsCreateModalOpen(true)}
            />
          </div>
        ) : (
          <div className="bg-white border border-border-tertiary rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-background-secondary border-b border-border-tertiary">
                  <tr>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Người dùng
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Email
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Vai trò
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Trạng thái
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Ngày tạo
                    </th>
                    <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Thao tác
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-tertiary">
                  {currentData.map((account) => (
                    <tr
                      key={account.id}
                      className="hover:bg-background-secondary transition-colors"
                    >
                      <td className="px-5 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-background-tertiary flex items-center justify-center mr-3">
                            <span className="text-text-primary font-medium text-sm">
                              {account.username.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <span className="text-base text-text-primary font-medium">
                            {account.username}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className="text-base text-text-primary">
                          {account.email || '-'}
                        </span>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <Badge
                          variant={account.role === 'manager' ? 'info' : 'default'}
                        >
                          {account.role === 'manager' ? 'Quản lý' : 'Nhân viên'}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <Badge
                          variant={account.status === 'active' ? 'success' : 'default'}
                          dot
                        >
                          {account.status === 'active' ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className="text-sm text-text-secondary">
                          {formatDate(account.createdAt)}
                        </span>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap text-right">
                        <Dropdown
                          trigger={
                            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-background-secondary transition-colors text-text-secondary hover:text-text-primary">
                              <MoreVerticalIcon size={20} />
                            </button>
                          }
                          items={[
                            {
                              label: 'Chỉnh sửa',
                              icon: EditIcon,
                              onClick: () => handleEdit(account),
                            },
                            ...(account.role === 'manager'
                              ? [
                                  {
                                    label: 'Đặt lại mật khẩu',
                                    icon: LockIcon,
                                    onClick: () => handleResetPassword(account.id),
                                  },
                                ]
                              : []),
                            {
                              label: 'Xóa',
                              icon: TrashIcon,
                              onClick: () => handleDeleteAccount(account.id),
                              danger: true,
                            },
                          ]}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modals */}
        <CreateAccountModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSubmit={handleCreateAccount}
        />

        <EditAccountModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false)
            setSelectedAccount(null)
          }}
          account={selectedAccount}
          onSubmit={handleEditAccount}
          onResetPassword={handleResetPassword}
        />
      </div>
    </DashboardLayout>
  )
}

export default Accounts
