import React, { useState, useEffect } from 'react'
import DashboardLayout from '../../../components/layout/DashboardLayout'
import { usePage } from '../../../contexts/PageContext'
import { useAuth } from '../../../contexts/AuthContext'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import FormGroup from '../../../components/ui/FormGroup'
import { useToast } from '../../../components/ui/Toast'
import { ProfileIcon } from '../../../components/icons'

const Profile: React.FC = () => {
  const { setPageTitle, setPageDescription, setPageActions, setFilters } = usePage()
  const { userName, userEmail, userRole, setUserInfo } = useAuth()
  const { show: showToast } = useToast()
  
  const [formData, setFormData] = useState({
    name: userName || '',
    email: userEmail || '',
  })
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    setPageTitle('Hồ sơ')
    setPageDescription('Quản lý thông tin cá nhân của bạn')
    setPageActions(undefined)
    setFilters(undefined)
    return () => {
      setPageTitle('Dashboard')
      setPageDescription(undefined)
      setPageActions(undefined)
      setFilters(undefined)
    }
  }, [setPageTitle, setPageDescription, setPageActions, setFilters])

  useEffect(() => {
    setFormData({
      name: userName || '',
      email: userEmail || '',
    })
  }, [userName, userEmail])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    
    try {
      // TODO: API call to update profile
      setUserInfo(formData.name, formData.email)
      showToast('Cập nhật hồ sơ thành công', 'success')
    } catch (error) {
      showToast('Có lỗi xảy ra khi cập nhật hồ sơ', 'error')
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
  }

  return (
    <DashboardLayout>
      <div className="w-full max-w-2xl">
        <div className="bg-white border border-border-tertiary rounded-xl p-8 shadow-sm">
          {/* Avatar Section */}
          <div className="flex items-center gap-6 mb-8 pb-8 border-b border-border-tertiary">
            <div className="w-20 h-20 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
              <ProfileIcon size={40} className="text-primary" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-semibold text-text-primary mb-1">
                {formData.name || 'Người dùng'}
              </h2>
              <p className="text-sm text-text-secondary mb-2">{formData.email}</p>
              <span
                className={`
                  inline-flex items-center px-3 py-1 rounded-full text-xs font-medium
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
          </div>

          {/* Form Section */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <FormGroup label="Tên hiển thị" required>
              <Input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange('name', e.target.value)}
                placeholder="Nhập tên hiển thị"
                required
              />
            </FormGroup>

            <FormGroup label="Email" required>
              <Input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange('email', e.target.value)}
                placeholder="Nhập email"
                required
              />
            </FormGroup>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-border-tertiary">
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setFormData({
                    name: userName || '',
                    email: userEmail || '',
                  })
                }}
              >
                Hủy
              </Button>
              <Button
                type="submit"
                variant="primary"
                isLoading={isLoading}
                disabled={isLoading}
              >
                Lưu thay đổi
              </Button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default Profile
