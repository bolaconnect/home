import React from 'react'
import { useSidebar } from '../../contexts/SidebarContext'
import { useAuth } from '../../contexts/AuthContext'
import { usePinLock } from '../../contexts/PinLockContext'
import { useToast } from '../ui/Toast'
import Sidebar from './Sidebar'
import TopBar from './TopBar'
import PinLockModal from '../ui/PinLockModal'

interface DashboardLayoutProps {
  children: React.ReactNode
}

const DashboardLayout: React.FC<DashboardLayoutProps> = ({ children }) => {
  const { isCollapsed } = useSidebar()
  const { userRole, userName, userEmail } = useAuth()
  const { isLocked, unlock } = usePinLock()
  const { ToastContainer } = useToast()
  
  // Default to manager if no role is set (for development/testing)
  const role = userRole || 'manager'
  const name = userName || 'Người dùng'
  const email = userEmail || 'user@example.com'

  return (
    <div className="min-h-screen bg-background-secondary flex relative">
      <Sidebar userRole={role} userName={name} userEmail={email} />
      <div className="flex-1 flex flex-col min-w-0">
          <TopBar />
        <main className="flex-1 bg-white overflow-y-auto">
          <div className="w-full px-4 py-6 md:px-6 md:py-8 lg:px-8 lg:py-8">
            {children}
          </div>
        </main>
      </div>
      {/* Lock Overlay */}
      {isLocked && (
        <div className="fixed inset-0 bg-white/80 backdrop-blur-md z-[10000] pointer-events-auto" />
      )}
      
      {/* PIN Lock Modal - Render outside overlay */}
      <PinLockModal
        isOpen={isLocked}
        onUnlock={unlock}
      />
      
      {/* Toast Container */}
      <ToastContainer />
    </div>
  )
}

export default DashboardLayout
