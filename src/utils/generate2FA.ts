/**
 * Utility để generate mã 2FA (TOTP) từ secret
 * Sử dụng thuật toán TOTP (RFC 6238) với HMAC-SHA1
 */

/**
 * Base32 decode - chuyển đổi base32 string thành bytes
 */
function base32Decode(encoded: string): Uint8Array {
  const base32Chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ234567'
  encoded = encoded.toUpperCase().replace(/=+$/, '')
  
  let bits = 0
  let value = 0
  let index = 0
  const output: number[] = []

  for (let i = 0; i < encoded.length; i++) {
    const char = encoded[i]
    const charIndex = base32Chars.indexOf(char)
    
    if (charIndex === -1) {
      throw new Error(`Invalid base32 character: ${char}`)
    }

    value = (value << 5) | charIndex
    bits += 5

    if (bits >= 8) {
      output[index++] = (value >>> (bits - 8)) & 255
      bits -= 8
    }
  }

  return new Uint8Array(output)
}

/**
 * HMAC-SHA1 implementation sử dụng Web Crypto API
 */
async function hmacSha1(key: Uint8Array, message: Uint8Array): Promise<Uint8Array> {
  const cryptoKey = await crypto.subtle.importKey(
    'raw',
    key,
    { name: 'HMAC', hash: 'SHA-1' },
    false,
    ['sign']
  )

  const signature = await crypto.subtle.sign('HMAC', cryptoKey, message)
  return new Uint8Array(signature)
}

/**
 * Dynamic truncation (RFC 4226)
 */
function dynamicTruncate(hs: Uint8Array): number {
  const offset = hs[19] & 0x0f
  return (
    ((hs[offset] & 0x7f) << 24) |
    ((hs[offset + 1] & 0xff) << 16) |
    ((hs[offset + 2] & 0xff) << 8) |
    (hs[offset + 3] & 0xff)
  )
}

/**
 * Generate TOTP code từ secret
 * @param secret - Base32 encoded secret (ví dụ: "JBSWY3DPEHPK3PXP")
 * @param timeStep - Time step trong seconds (mặc định 30)
 * @param digits - Số chữ số của mã (mặc định 6)
 * @returns Mã 2FA 6 chữ số
 */
export async function generate2FA(
  secret: string,
  timeStep: number = 30,
  digits: number = 6
): Promise<string> {
  try {
    // Decode secret từ base32
    const key = base32Decode(secret.replace(/\s/g, ''))

    // Tính time counter (số lần time step đã trôi qua từ epoch)
    const time = Math.floor(Date.now() / 1000)
    const counter = Math.floor(time / timeStep)

    // Chuyển counter thành 8-byte buffer (big-endian)
    const counterBuffer = new ArrayBuffer(8)
    const counterView = new DataView(counterBuffer)
    counterView.setUint32(4, counter, false) // Big-endian

    // Tính HMAC-SHA1
    const hmac = await hmacSha1(key, new Uint8Array(counterBuffer))

    // Dynamic truncation
    const code = dynamicTruncate(hmac) % Math.pow(10, digits)

    // Format thành string với leading zeros
    return code.toString().padStart(digits, '0')
  } catch (error) {
    console.error('Error generating 2FA code:', error)
    throw new Error('Invalid 2FA secret or error generating code')
  }
}

/**
 * Generate TOTP code với thời gian cụ thể (dùng cho testing)
 */
export async function generate2FAAtTime(
  secret: string,
  timestamp: number,
  timeStep: number = 30,
  digits: number = 6
): Promise<string> {
  try {
    const key = base32Decode(secret.replace(/\s/g, ''))
    const counter = Math.floor(timestamp / timeStep)

    const counterBuffer = new ArrayBuffer(8)
    const counterView = new DataView(counterBuffer)
    counterView.setUint32(4, counter, false)

    const hmac = await hmacSha1(key, new Uint8Array(counterBuffer))
    const code = dynamicTruncate(hmac) % Math.pow(10, digits)

    return code.toString().padStart(digits, '0')
  } catch (error) {
    console.error('Error generating 2FA code:', error)
    throw new Error('Invalid 2FA secret or error generating code')
  }
}

/**
 * Tính thời gian còn lại trước khi mã 2FA thay đổi (trong seconds)
 */
export function get2FARemainingTime(timeStep: number = 30): number {
  const time = Math.floor(Date.now() / 1000)
  return timeStep - (time % timeStep)
}

/**
 * Kiểm tra secret có hợp lệ không (base32 format)
 */
export function isValid2FASecret(secret: string): boolean {
  const base32Regex = /^[A-Z2-7]+=*$/i
  const cleaned = secret.replace(/\s/g, '')
  return base32Regex.test(cleaned) && cleaned.length >= 16
}
