import React from 'react'
import { Link } from 'react-router-dom'
import Button from '../../components/ui/Button'
import { EmployeeIcon, ProfileIcon } from '../../components/icons'

const LoginType: React.FC = () => {
  return (
    <div className="min-h-screen bg-background-secondary flex items-center justify-center px-4 py-8 md:py-16">
      <div className="w-full max-w-md">
        <div className="bg-white rounded-xl shadow-sm p-8 md:p-10">
          <h1 className="text-4xl md:text-[32px] font-semibold text-text-primary mb-2 text-center">
            Chọn loại đăng nhập
          </h1>
          <p className="text-sm text-text-secondary mb-8 text-center">
            Vui lòng chọn loại tài khoản của bạn
          </p>

          <div className="space-y-4">
            <Link to="/login/manager" className="block">
              <Button
                variant="primary"
                fullWidth
                className="h-14 text-base justify-center"
              >
                <ProfileIcon size={24} className="mr-3" />
                Đăng nhập Quản lý
              </Button>
            </Link>

            <Link to="/login/employee" className="block">
              <Button
                variant="secondary"
                fullWidth
                className="h-14 text-base justify-center"
              >
                <EmployeeIcon size={24} className="mr-3" />
                Đăng nhập Nhân viên
              </Button>
            </Link>
          </div>

          <div className="mt-8 pt-8 border-t border-border-tertiary">
            <p className="text-xs text-text-secondary text-center mb-4">
              Chưa có tài khoản quản lý?
            </p>
            <Link to="/register/manager" className="block">
              <Button variant="secondary" fullWidth>
                Đăng ký tài khoản quản lý
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default LoginType
