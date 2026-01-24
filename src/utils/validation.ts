export const validateEmail = (email: string): string | null => {
  if (!email) {
    return 'Email là bắt buộc'
  }
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  if (!emailRegex.test(email)) {
    return 'Email không hợp lệ'
  }
  return null
}

export const validatePassword = (password: string): string | null => {
  if (!password) {
    return 'Mật khẩu là bắt buộc'
  }
  if (password.length < 8) {
    return 'Mật khẩu phải có ít nhất 8 ký tự'
  }
  return null
}

export const validateCode = (code: string): string | null => {
  if (!code) {
    return 'Mã là bắt buộc'
  }
  if (code.length !== 16) {
    return 'Mã phải có đúng 16 ký tự'
  }
  if (!/^[A-Z0-9]+$/.test(code)) {
    return 'Mã chỉ chứa chữ cái và số'
  }
  return null
}

export const validateUsername = (username: string): string | null => {
  if (!username) {
    return 'Tên đăng nhập là bắt buộc'
  }
  if (username.length < 3) {
    return 'Tên đăng nhập phải có ít nhất 3 ký tự'
  }
  return null
}
