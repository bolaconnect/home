import React, { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { useSidebar } from '../../contexts/SidebarContext'
import { usePage } from '../../contexts/PageContext'
import { useAuth } from '../../contexts/AuthContext'
import { usePinLock } from '../../contexts/PinLockContext'
import Dropdown from '../ui/Dropdown'
import CreatePinModal from '../ui/CreatePinModal'
import ChangePinModal from '../ui/ChangePinModal'
import { BellIcon, MenuIcon, ProfileIcon, LockIcon, LogoutIcon } from '../icons'

const TopBar: React.FC = () => {
  const location = useLocation()
  const navigate = useNavigate()
  const { toggleMobile } = useSidebar()
  const { pageTitle, pageDescription, pageActions, filters } = usePage()
  const { userName, userRole, logout } = useAuth()
  const { isLocked, hasPin, lock, unlock, createPin, changePin, verifyPin } = usePinLock()
  const [isCreatePinModalOpen, setIsCreatePinModalOpen] = useState(false)
  const [isChangePinModalOpen, setIsChangePinModalOpen] = useState(false)

  const getBreadcrumbs = () => {
    const path = location.pathname
    const parts = path.split('/').filter(Boolean)
    
    if (parts.length === 0) return 'Dashboard'
    
    const breadcrumbs: string[] = []
    const pathMap: Record<string, string> = {
      'accounts': 'Tài khoản',
      'employees': 'Nhân viên',
      'cards': 'Thẻ',
      'mails': 'Mail',
      'shared': 'Dữ liệu chung',
      'profile': 'Profile',
      'change-password': 'Đổi mật khẩu',
      'threshold': 'Ngưỡng',
      '533': '533',
      'apps': 'Quản lý App',
    }
    
    parts.forEach((part) => {
      if (pathMap[part]) {
        breadcrumbs.push(pathMap[part])
      } else if (part && breadcrumbs.length === 0) {
        breadcrumbs.push('Dashboard')
      }
    })
    
    return breadcrumbs.join(' / ')
  }

  return (
    <header className="sticky top-0 z-30 bg-white border-b border-border-tertiary">
      {/* Top row: Hamburger, Title, Search, Notifications, User */}
      <div className="h-16 px-4 lg:px-6 flex items-center justify-between">
        {/* Left: Hamburger (mobile) + Title */}
        <div className="flex items-center gap-4 flex-1 min-w-0">
          <button
            onClick={toggleMobile}
            className="lg:hidden flex items-center justify-center w-10 h-10 rounded-md hover:bg-background-secondary transition-apple text-text-secondary"
            aria-label="Toggle menu"
          >
            <MenuIcon size={20} />
          </button>
          <div className="min-w-0">
            <h1 className="text-xl font-semibold text-text-primary truncate">{pageTitle}</h1>
            {pageDescription && (
              <p className="text-sm text-text-secondary truncate">{pageDescription}</p>
            )}
          </div>
        </div>

        {/* Right: Actions, Notifications + User menu */}
        <div className="flex items-center gap-3">
          {/* Page Actions */}
          {pageActions && (
            <div className="flex items-center gap-2">
              {pageActions}
            </div>
          )}

          {/* Lock Button */}
          {hasPin && (
            <button
              onClick={lock}
              className="flex items-center justify-center w-10 h-10 rounded-lg hover:bg-background-secondary transition-apple text-text-secondary hover:text-text-primary"
              aria-label="Khóa ứng dụng"
              title="Khóa ứng dụng"
            >
              <LockIcon size={20} />
            </button>
          )}

          {/* Notifications */}
          <button
            className="relative flex items-center justify-center w-10 h-10 rounded-lg hover:bg-background-secondary transition-apple text-text-secondary hover:text-text-primary"
            aria-label="Notifications"
          >
            <BellIcon size={20} />
            <span className="absolute top-2 right-2 w-2 h-2 bg-error rounded-full"></span>
          </button>

          {/* User menu */}
          <div className="flex items-center gap-3 pl-3 border-l border-border-tertiary">
            <div className="hidden sm:block text-right">
              <p className="text-sm font-medium text-text-primary">{userName || 'Người dùng'}</p>
              <p className="text-xs text-text-secondary">{userRole === 'manager' ? 'Quản lý' : 'Nhân viên'}</p>
            </div>
            <Dropdown
              trigger={
                <button className="w-9 h-9 rounded-full bg-primary/10 flex items-center justify-center hover:bg-primary/20 transition-colors cursor-pointer">
                  <span className="text-primary font-medium text-sm">
                    {(userName || 'U').charAt(0).toUpperCase()}
                  </span>
                </button>
              }
              items={[
                {
                  label: 'Profile',
                  icon: ProfileIcon,
                  onClick: () => navigate('/profile'),
                },
                {
                  label: 'Đổi mật khẩu',
                  icon: LockIcon,
                  onClick: () => navigate('/change-password'),
                },
                ...(hasPin
                  ? [
                      {
                        label: 'Đổi mã PIN',
                        icon: LockIcon,
                        onClick: () => setIsChangePinModalOpen(true),
                      },
                    ]
                  : [
                      {
                        label: 'Tạo mã PIN',
                        icon: LockIcon,
                        onClick: () => setIsCreatePinModalOpen(true),
                      },
                    ]),
                {
                  label: 'Đăng xuất',
                  icon: LogoutIcon,
                  onClick: async () => {
                    await logout()
                    navigate('/login/manager')
                  },
                  danger: true,
                },
              ]}
              align="right"
            />
          </div>
        </div>
      </div>

      {/* Bottom row: Filters */}
      {filters && (
        <div className="px-4 lg:px-6 py-3 border-t border-border-tertiary bg-background-secondary">
          {filters}
        </div>
      )}

      {/* PIN Modals */}
      <CreatePinModal
        isOpen={isCreatePinModalOpen}
        onClose={() => setIsCreatePinModalOpen(false)}
        onCreate={createPin}
      />
      <ChangePinModal
        isOpen={isChangePinModalOpen}
        onClose={() => setIsChangePinModalOpen(false)}
        onVerify={verifyPin}
        onChange={(oldPin, newPin) => {
          const success = changePin(oldPin, newPin)
          if (success) {
            setIsChangePinModalOpen(false)
          }
          return success
        }}
      />
    </header>
  )
}

export default TopBar
