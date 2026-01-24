import React, { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import Checkbox from '../../components/ui/Checkbox'
import { validateEmail, validatePassword } from '../../utils/validation'
import { useAuth } from '../../contexts/AuthContext'
import { loginManager, loginWithGoogle, getUserData } from '../../services/authService'
import { useToast } from '../../components/ui/Toast'
import { GoogleIcon } from '../../components/icons'

interface LoginFormData {
  email: string
  password: string
  remember: boolean
}

const LoginManager: React.FC = () => {
  const navigate = useNavigate()
  const { setUserRole, setUserInfo } = useAuth()
  const { show: showToast } = useToast()
  const [emailError, setEmailError] = useState<string | null>(null)
  const [passwordError, setPasswordError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({
    defaultValues: {
      remember: false,
    },
  })

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const error = validateEmail(value)
    setEmailError(error)
  }

  const handlePasswordChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const error = validatePassword(value)
    setPasswordError(error)
  }

  const onSubmit = async (data: LoginFormData) => {
    const emailErr = validateEmail(data.email)
    const passwordErr = validatePassword(data.password)

    if (emailErr || passwordErr) {
      setEmailError(emailErr)
      setPasswordError(passwordErr)
      return
    }

    setIsLoading(true)
    try {
      const userCredential = await loginManager(data.email, data.password)
      const userData = await getUserData(userCredential.user.uid)
      
      if (userData) {
        setUserRole(userData.role)
        setUserInfo(userData.name, userData.email)
      } else {
        setUserRole('manager')
        setUserInfo(userCredential.user.displayName || 'Manager', userCredential.user.email || data.email)
      }
      
      showToast('Đăng nhập thành công', 'success')
      navigate('/')
    } catch (error: any) {
      showToast(error.message || 'Đăng nhập thất bại', 'error')
      if (error.message.includes('Email')) {
        setEmailError(error.message)
      } else if (error.message.includes('Mật khẩu')) {
        setPasswordError(error.message)
      }
    } finally {
      setIsLoading(false)
    }
  }

  const handleGoogleLogin = async () => {
    setIsGoogleLoading(true)
    try {
      const userCredential = await loginWithGoogle()
      const userData = await getUserData(userCredential.user.uid)
      
      if (userData) {
        setUserRole(userData.role)
        setUserInfo(userData.name, userData.email)
      } else {
        setUserRole('manager')
        setUserInfo(userCredential.user.displayName || 'User', userCredential.user.email || '')
      }
      
      showToast('Đăng nhập với Google thành công', 'success')
      navigate('/')
    } catch (error: any) {
      showToast(error.message || 'Đăng nhập với Google thất bại', 'error')
    } finally {
      setIsGoogleLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-background-secondary flex items-center justify-center px-4 py-8 md:py-16">
      <div className="w-full max-w-[400px] bg-white rounded-xl shadow-sm p-6 md:p-8">
        <h1 className="text-4xl md:text-[32px] font-semibold text-text-primary mb-2">
          Đăng nhập
        </h1>
        <p className="text-sm text-text-secondary mb-8">
          Đăng nhập vào tài khoản quản lý
        </p>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <Input
              label="Email"
              type="email"
              placeholder="name@example.com"
              required
              error={emailError || errors.email?.message}
              {...register('email', {
                required: 'Email là bắt buộc',
                onChange: handleEmailChange,
              })}
            />
          </div>

          <div>
            <Input
              label="Mật khẩu"
              type="password"
              placeholder="Nhập mật khẩu"
              required
              showPasswordToggle
              error={passwordError || errors.password?.message}
              {...register('password', {
                required: 'Mật khẩu là bắt buộc',
                onChange: handlePasswordChange,
              })}
            />
          </div>

          <div className="flex items-center justify-between">
            <Checkbox
              label="Ghi nhớ đăng nhập"
              {...register('remember')}
            />
            <Link
              to="/forgot-password"
              className="text-sm text-primary hover:text-primary-hover transition-apple"
            >
              Quên mật khẩu?
            </Link>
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

        <div className="mt-6">
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-border-tertiary"></div>
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="px-2 bg-white text-text-secondary">Hoặc</span>
            </div>
          </div>

          <Button
            type="button"
            variant="secondary"
            fullWidth
            loading={isGoogleLoading}
            onClick={handleGoogleLogin}
            className="mt-6"
          >
            <GoogleIcon size={20} className="mr-2" />
            Đăng nhập với Google
          </Button>
        </div>

        <div className="mt-6 text-center space-y-2">
          <Link
            to="/login"
            className="block text-sm text-text-secondary hover:text-text-primary transition-apple mb-2"
          >
            ← Quay lại chọn loại đăng nhập
          </Link>
          <Link
            to="/register/manager"
            className="block text-sm text-primary hover:text-primary-hover transition-apple"
          >
            Chưa có tài khoản? Đăng ký
          </Link>
        </div>
      </div>
    </div>
  )
}

export default LoginManager
