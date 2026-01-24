import React from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'

const Dashboard: React.FC = () => {
  return (
    <DashboardLayout>
      <div>
        <h1 className="text-4xl font-semibold text-text-primary mb-2">
          Dashboard
        </h1>
        <p className="text-base text-text-secondary mb-8">
          Chào mừng trở lại! Đây là trang tổng quan của bạn.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div className="bg-white border border-border-tertiary rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-medium text-text-primary mb-2">
              Tổng số thẻ
            </h3>
            <p className="text-3xl font-semibold text-text-primary">0</p>
          </div>
          <div className="bg-white border border-border-tertiary rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-medium text-text-primary mb-2">
              Tổng số mail
            </h3>
            <p className="text-3xl font-semibold text-text-primary">0</p>
          </div>
          <div className="bg-white border border-border-tertiary rounded-xl p-6 shadow-sm">
            <h3 className="text-lg font-medium text-text-primary mb-2">
              Nhân viên
            </h3>
            <p className="text-3xl font-semibold text-text-primary">0</p>
          </div>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Dashboard
