import React from 'react'
import { useNavigate } from 'react-router-dom'
import Button from '../ui/Button'
import EmptyState from '../ui/EmptyState'
import { LockIcon } from '../icons'

const Unauthorized: React.FC = () => {
  const navigate = useNavigate()

  return (
    <div className="min-h-screen bg-background-secondary flex items-center justify-center px-4">
      <div className="w-full max-w-md">
        <div className="bg-white border border-border-tertiary rounded-xl p-8 shadow-sm">
          <EmptyState
            icon={<LockIcon size={64} className="text-error" />}
            title="Không có quyền truy cập"
            description="Bạn không có quyền truy cập trang này. Vui lòng liên hệ quản trị viên nếu bạn cần quyền truy cập."
            actionLabel="Về trang chủ"
            onAction={() => navigate('/')}
          />
        </div>
      </div>
    </div>
  )
}

export default Unauthorized
