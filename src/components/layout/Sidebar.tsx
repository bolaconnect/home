import React from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { useSidebar } from '../../contexts/SidebarContext'
import { useAuth } from '../../contexts/AuthContext'
import {
  EmployeeIcon,
  CardIcon,
  MailIcon,
  DatabaseIcon,
  ChevronLeftIcon,
  AppIcon,
} from '../icons'

interface MenuItem {
  label: string
  path: string
  icon: React.ComponentType<{ className?: string; size?: number }>
  section?: string
  managerOnly?: boolean
}

const menuItems: MenuItem[] = [
  // Quản lý section
  { label: 'Quản lý nhân viên', path: '/employees', icon: EmployeeIcon, section: 'Quản lý', managerOnly: true },
  { label: 'Quản lý App', path: '/apps', icon: AppIcon, section: 'Quản lý', managerOnly: true },
  // Dữ liệu riêng section
  { label: 'Thẻ', path: '/cards', icon: CardIcon, section: 'Dữ liệu riêng' },
  { label: 'Mail', path: '/mails', icon: MailIcon, section: 'Dữ liệu riêng' },
  { label: 'Ngưỡng', path: '/threshold', icon: DatabaseIcon, section: 'Dữ liệu riêng' },
  { label: '533', path: '/533', icon: DatabaseIcon, section: 'Dữ liệu riêng' },
  // Dữ liệu chung section
  { label: 'Dữ liệu chung', path: '/shared', icon: DatabaseIcon, section: 'Dữ liệu chung' },
]

interface SidebarProps {
  userRole?: 'manager' | 'employee'
  userName?: string
  userEmail?: string
}

const Sidebar: React.FC<SidebarProps> = ({
  userRole = 'manager',
  userName = 'Người dùng',
  userEmail = 'user@example.com',
}) => {
  const location = useLocation()
  const { isCollapsed, isMobileOpen, toggleCollapse, closeMobile } = useSidebar()

  const filteredItems = menuItems.filter(
    (item) => !item.managerOnly || userRole === 'manager'
  )

  const groupedItems = filteredItems.reduce((acc, item) => {
    const section = item.section || 'Khác'
    if (!acc[section]) {
      acc[section] = []
    }
    acc[section].push(item)
    return acc
  }, {} as Record<string, MenuItem[]>)

  const isActive = (path: string) => location.pathname === path

  return (
    <>
      {/* Mobile overlay */}
      <div
        className={`lg:hidden fixed inset-0 bg-black/50 z-40 transition-opacity duration-300 ${
          isMobileOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
        }`}
        onClick={closeMobile}
      />

      {/* Sidebar */}
      <aside
        className={`
          fixed lg:sticky top-0 left-0 h-screen z-50
          bg-background-secondary border-r border-border-tertiary
          flex flex-col flex-shrink-0
          transition-all duration-300 ease-in-out
          ${isCollapsed ? 'w-16' : 'w-[240px]'}
          ${isMobileOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'}
          lg:h-screen
        `}
      >
        {/* Logo/App name */}
        <div className="h-16 px-5 flex items-center justify-between border-b border-border-tertiary">
          {!isCollapsed && (
            <h2 className="text-lg font-semibold text-text-primary">Manager MMO</h2>
          )}
          <button
            onClick={toggleCollapse}
            className="lg:flex hidden items-center justify-center w-8 h-8 rounded-md hover:bg-background-tertiary transition-apple text-text-secondary hover:text-text-primary"
            aria-label="Toggle sidebar"
          >
            <ChevronLeftIcon
              className={`transition-transform duration-300 ${isCollapsed ? 'rotate-180' : ''}`}
            />
          </button>
        </div>

        {/* Menu items */}
        <nav className="flex-1 overflow-y-auto py-4 px-2">
          {Object.entries(groupedItems).map(([section, items], sectionIndex) => {
            const isSharedSection = section === 'Dữ liệu chung'
            return (
              <div 
                key={section} 
                className={`${sectionIndex > 0 ? 'mt-8' : 'mb-6'} ${isSharedSection ? 'pt-6 border-t border-border-tertiary' : ''}`}
              >
                {!isCollapsed && (
                  <h3 className={`px-5 mb-2 text-xs font-medium uppercase tracking-wider ${
                    isSharedSection 
                      ? 'text-text-primary font-semibold' 
                      : 'text-text-secondary'
                  }`}>
                    {section}
                  </h3>
                )}
                <div className="space-y-1">
                  {items.map((item) => {
                    const Icon = item.icon
                    const active = isActive(item.path)
                    return (
                      <Link
                        key={item.path}
                        to={item.path}
                        onClick={closeMobile}
                        className={`
                          flex items-center h-11 px-5 rounded-lg
                          text-base font-normal
                          transition-all duration-200
                          ${
                            active
                              ? 'bg-primary/10 text-primary font-medium'
                              : 'text-text-primary hover:bg-black/5'
                          }
                          ${isCollapsed ? 'justify-center px-0' : ''}
                        `}
                        title={isCollapsed ? item.label : undefined}
                      >
                        <Icon size={20} className={isCollapsed ? '' : 'mr-3'} />
                        {!isCollapsed && <span>{item.label}</span>}
                      </Link>
                    )
                  })}
                </div>
              </div>
            )
          })}
        </nav>

        {/* User profile */}
        <div className="border-t border-border-tertiary p-4">
          {!isCollapsed ? (
            <>
              <div className="flex items-center mb-3">
                <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center mr-3">
                  <span className="text-primary font-medium text-sm">
                    {userName.charAt(0).toUpperCase()}
                  </span>
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-text-primary truncate">
                    {userName}
                  </p>
                  <p className="text-xs text-text-secondary truncate">{userEmail}</p>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span
                  className={`
                    inline-flex items-center px-2 py-1 rounded text-xs font-medium
                    ${
                      userRole === 'manager'
                        ? 'bg-primary/10 text-primary'
                        : 'bg-background-tertiary text-text-secondary'
                    }
                  `}
                >
                  {userRole === 'manager' ? 'Quản lý' : 'Nhân viên'}
                </span>
              </div>
            </>
          ) : (
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                <span className="text-primary font-medium text-sm">
                  {userName.charAt(0).toUpperCase()}
                </span>
              </div>
            </div>
          )}
        </div>
      </aside>
    </>
  )
}

export default Sidebar
