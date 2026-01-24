import React, { useState } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import { useForm, Controller } from 'react-hook-form'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { validateUsername, validateCode } from '../../utils/validation'
import { useAuth } from '../../contexts/AuthContext'
import { loginEmployee } from '../../services/authService'
import { useToast } from '../../components/ui/Toast'

interface LoginFormData {
  username: string
  code: string
}

const LoginEmployee: React.FC = () => {
  const navigate = useNavigate()
  const { setEmployeeSession } = useAuth()
  const { show: showToast } = useToast()
  const [usernameError, setUsernameError] = useState<string | null>(null)
  const [codeError, setCodeError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = useForm<LoginFormData>()

  const handleUsernameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const error = validateUsername(value)
    setUsernameError(error)
  }

  const handleCodeChange = (value: string, onChange: (value: string) => void) => {
    let formattedValue = value.toUpperCase().replace(/[^A-Z0-9]/g, '')
    if (formattedValue.length > 16) {
      formattedValue = formattedValue.slice(0, 16)
    }
    onChange(formattedValue)
    
    const error = validateCode(formattedValue)
    setCodeError(error)
  }

  const onSubmit = async (data: LoginFormData) => {
    const usernameErr = validateUsername(data.username)
    const codeErr = validateCode(data.code)

    if (usernameErr || codeErr) {
      setUsernameError(usernameErr)
      setCodeError(codeErr)
      return
    }

    setIsLoading(true)
    try {
      const { employee, userData } = await loginEmployee(data.username, data.code.toUpperCase())
      
      // Set employee session
      setEmployeeSession({
        employeeId: employee.id,
        userId: employee.userId,
        username: employee.username,
        name: userData.name,
        email: userData.email,
      })
      
      showToast('Đăng nhập thành công. Mã truy cập đã được tự động đổi.', 'success')
      navigate('/')
    } catch (error: any) {
      showToast(error.message || 'Đăng nhập thất bại', 'error')
      if (error.message.includes('Tên đăng nhập') || error.message.includes('mã')) {
        setCodeError(error.message)
      }
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background-secondary flex items-center justify-center px-4 py-8 md:py-16">
      <div className="w-full max-w-[400px] bg-white rounded-xl shadow-sm p-6 md:p-8">
        <h1 className="text-4xl md:text-[32px] font-semibold text-text-primary mb-2">
          Đăng nhập nhân viên
        </h1>
        <p className="text-sm text-text-secondary mb-8">
          Đăng nhập bằng tên đăng nhập và mã truy cập
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <Input
              label="Tên đăng nhập"
              type="text"
              placeholder="Tên đăng nhập"
              required
              error={usernameError || errors.username?.message}
              {...register('username', {
                required: 'Tên đăng nhập là bắt buộc',
                onChange: handleUsernameChange,
              })}
            />
          </div>

          <div>
            <Controller
              name="code"
              control={control}
              rules={{ required: 'Mã là bắt buộc' }}
              render={({ field }) => (
                <Input
                  label="Mã truy cập"
                  type="text"
                  placeholder="Nhập mã 16 ký tự"
                  required
                  maxLength={16}
                  error={codeError || errors.code?.message}
                  className="font-mono text-base tracking-[2px] uppercase"
                  value={field.value || ''}
                  onChange={(e) => {
                    handleCodeChange(e.target.value, field.onChange)
                  }}
                />
              )}
            />
            <div className="mt-2 p-3 bg-info/10 border border-info/20 rounded-md">
              <p className="text-xs text-text-secondary">
                ℹ️ Mã sẽ tự động thay đổi sau khi đăng nhập thành công để bảo mật
              </p>
            </div>
          </div>

          <Button
            type="submit"
            variant="primary"
            fullWidth
            loading={isLoading}
            className="mt-8"
          >
            Đăng nhập
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/login"
            className="text-sm text-primary hover:text-primary-hover transition-apple"
          >
            ← Quay lại chọn loại đăng nhập
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LoginEmployee
