import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { useForm } from 'react-hook-form'
import Button from '../../components/ui/Button'
import Input from '../../components/ui/Input'
import { validateEmail } from '../../utils/validation'

interface ForgotPasswordFormData {
  email: string
}

const ForgotPassword: React.FC = () => {
  const [emailError, setEmailError] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isSubmitted, setIsSubmitted] = useState(false)

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<ForgotPasswordFormData>()

  const handleEmailChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    const error = validateEmail(value)
    setEmailError(error)
  }

  const onSubmit = async (data: ForgotPasswordFormData) => {
    const emailErr = validateEmail(data.email)

    if (emailErr) {
      setEmailError(emailErr)
      return
    }

    setIsLoading(true)
    // TODO: Implement API call
    console.log('Forgot password data:', data)
    setTimeout(() => {
      setIsLoading(false)
      setIsSubmitted(true)
    }, 1000)
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen bg-background-secondary flex items-center justify-center px-4 py-8 md:py-16">
        <div className="w-full max-w-[400px] bg-white rounded-xl shadow-sm p-6 md:p-8 text-center">
          <div className="w-16 h-16 bg-success/10 rounded-full flex items-center justify-center mx-auto mb-6">
            <svg
              className="w-8 h-8 text-success"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h1 className="text-4xl md:text-[32px] font-semibold text-text-primary mb-2">
            Đã gửi email
          </h1>
          <p className="text-sm text-text-secondary mb-8">
            Chúng tôi đã gửi link đặt lại mật khẩu đến email của bạn. Vui lòng kiểm tra hộp thư và làm theo hướng dẫn.
          </p>
          <div className="space-y-4">
            <Button
              variant="primary"
              fullWidth
              onClick={() => setIsSubmitted(false)}
            >
              Gửi lại email
            </Button>
            <Link to="/login/manager">
              <Button variant="text" fullWidth>
                Quay lại đăng nhập
              </Button>
            </Link>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-background-secondary flex items-center justify-center px-4 py-8 md:py-16">
      <div className="w-full max-w-[400px] bg-white rounded-xl shadow-sm p-6 md:p-8">
        <h1 className="text-4xl md:text-[32px] font-semibold text-text-primary mb-2">
          Quên mật khẩu
        </h1>
        <p className="text-sm text-text-secondary mb-8">
          Nhập email của bạn và chúng tôi sẽ gửi link đặt lại mật khẩu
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

          <Button
            type="submit"
            variant="primary"
            fullWidth
            loading={isLoading}
            className="mt-8"
          >
            Gửi link đặt lại mật khẩu
          </Button>
        </form>

        <div className="mt-6 text-center">
          <Link
            to="/login/manager"
            className="text-sm text-primary hover:text-primary-hover transition-apple"
          >
            Quay lại đăng nhập
          </Link>
        </div>
      </div>
    </div>
  )
}

export default ForgotPassword
