import React, { useState, useEffect } from 'react'
import DashboardLayout from '../../../components/layout/DashboardLayout'
import { usePage } from '../../../contexts/PageContext'
import Button from '../../../components/ui/Button'
import Input from '../../../components/ui/Input'
import FormGroup from '../../../components/ui/FormGroup'
import PasswordStrength from '../../../components/ui/PasswordStrength'
import { useToast } from '../../../components/ui/Toast'
import { LockIcon } from '../../../components/icons'

const ChangePassword: React.FC = () => {
  const { setPageTitle, setPageDescription, setPageActions, setFilters } = usePage()
  const { show: showToast } = useToast()
  
  const [formData, setFormData] = useState({
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  })
  const [isLoading, setIsLoading] = useState(false)
  const [errors, setErrors] = useState<Record<string, string>>({})

  useEffect(() => {
    setPageTitle('Đổi mật khẩu')
    setPageDescription('Cập nhật mật khẩu của bạn để bảo mật tài khoản')
    setPageActions(undefined)
    setFilters(undefined)
    return () => {
      setPageTitle('Dashboard')
      setPageDescription(undefined)
      setPageActions(undefined)
      setFilters(undefined)
    }
  }, [setPageTitle, setPageDescription, setPageActions, setFilters])

  const validateForm = () => {
    const newErrors: Record<string, string> = {}

    if (!formData.currentPassword) {
      newErrors.currentPassword = 'Vui lòng nhập mật khẩu hiện tại'
    }

    if (!formData.newPassword) {
      newErrors.newPassword = 'Vui lòng nhập mật khẩu mới'
    } else if (formData.newPassword.length < 8) {
      newErrors.newPassword = 'Mật khẩu phải có ít nhất 8 ký tự'
    } else if (formData.newPassword === formData.currentPassword) {
      newErrors.newPassword = 'Mật khẩu mới phải khác mật khẩu hiện tại'
    }

    if (!formData.confirmPassword) {
      newErrors.confirmPassword = 'Vui lòng xác nhận mật khẩu mới'
    } else if (formData.newPassword !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Mật khẩu xác nhận không khớp'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    
    if (!validateForm()) {
      return
    }

    setIsLoading(true)
    
    try {
      // TODO: API call to change password
      await new Promise(resolve => setTimeout(resolve, 1000)) // Simulate API call
      
      showToast('Đổi mật khẩu thành công', 'success')
      setFormData({
        currentPassword: '',
        newPassword: '',
        confirmPassword: '',
      })
      setErrors({})
    } catch (error) {
      showToast('Mật khẩu hiện tại không đúng', 'error')
      setErrors({ currentPassword: 'Mật khẩu hiện tại không đúng' })
    } finally {
      setIsLoading(false)
    }
  }

  const handleChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }))
    // Clear error when user starts typing
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: '' }))
    }
  }

  return (
    <DashboardLayout>
      <div className="w-full max-w-2xl">
        <div className="bg-white border border-border-tertiary rounded-xl p-8 shadow-sm">
          {/* Header */}
          <div className="flex items-center gap-4 mb-8 pb-8 border-b border-border-tertiary">
            <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
              <LockIcon size={24} className="text-primary" />
            </div>
            <div>
              <h2 className="text-xl font-semibold text-text-primary mb-1">
                Đổi mật khẩu
              </h2>
              <p className="text-sm text-text-secondary">
                Vui lòng nhập mật khẩu hiện tại và mật khẩu mới
              </p>
            </div>
          </div>

          {/* Form Section */}
          <form onSubmit={handleSubmit} className="space-y-6">
            <FormGroup label="Mật khẩu hiện tại" required error={errors.currentPassword}>
              <Input
                type="password"
                value={formData.currentPassword}
                onChange={(e) => handleChange('currentPassword', e.target.value)}
                placeholder="Nhập mật khẩu hiện tại"
                required
                error={errors.currentPassword}
                showPasswordToggle
              />
            </FormGroup>

            <FormGroup label="Mật khẩu mới" required error={errors.newPassword}>
              <Input
                type="password"
                value={formData.newPassword}
                onChange={(e) => handleChange('newPassword', e.target.value)}
                placeholder="Nhập mật khẩu mới"
                required
                error={errors.newPassword}
                showPasswordToggle
              />
              {formData.newPassword && (
                <div className="mt-2">
                  <PasswordStrength password={formData.newPassword} />
                </div>
              )}
            </FormGroup>

            <FormGroup label="Xác nhận mật khẩu mới" required error={errors.confirmPassword}>
              <Input
                type="password"
                value={formData.confirmPassword}
                onChange={(e) => handleChange('confirmPassword', e.target.value)}
                placeholder="Nhập lại mật khẩu mới"
                required
                error={errors.confirmPassword}
                showPasswordToggle
              />
            </FormGroup>

            <div className="flex items-center justify-end gap-3 pt-4 border-t border-border-tertiary">
              <Button
                type="button"
                variant="secondary"
                onClick={() => {
                  setFormData({
                    currentPassword: '',
                    newPassword: '',
                    confirmPassword: '',
                  })
                  setErrors({})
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
                Đổi mật khẩu
              </Button>
            </div>
          </form>
        </div>
      </div>
    </DashboardLayout>
  )
}

export default ChangePassword
