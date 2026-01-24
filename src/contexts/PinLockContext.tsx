import React, { createContext, useContext, useState, useEffect } from 'react'

interface PinLockContextType {
  isLocked: boolean
  hasPin: boolean
  lock: () => void
  unlock: (pin: string) => boolean
  createPin: (pin: string) => void
  changePin: (oldPin: string, newPin: string) => boolean
  verifyPin: (pin: string) => boolean
}

const PinLockContext = createContext<PinLockContextType | undefined>(undefined)

export const PinLockProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isLocked, setIsLocked] = useState(false)
  const [hasPin, setHasPin] = useState(false)

  useEffect(() => {
    // Check if PIN exists in localStorage
    const storedPin = localStorage.getItem('app_pin')
    setHasPin(!!storedPin)
  }, [])

  const lock = () => {
    if (hasPin) {
      setIsLocked(true)
    }
  }

  const unlock = (pin: string): boolean => {
    const storedPin = localStorage.getItem('app_pin')
    if (storedPin && storedPin === pin) {
      setIsLocked(false)
      return true
    }
    return false
  }

  const createPin = (pin: string) => {
    localStorage.setItem('app_pin', pin)
    setHasPin(true)
  }

  const changePin = (oldPin: string, newPin: string): boolean => {
    const storedPin = localStorage.getItem('app_pin')
    if (storedPin && storedPin === oldPin) {
      localStorage.setItem('app_pin', newPin)
      return true
    }
    return false
  }

  const verifyPin = (pin: string): boolean => {
    const storedPin = localStorage.getItem('app_pin')
    return storedPin === pin
  }

  return (
    <PinLockContext.Provider
      value={{
        isLocked,
        hasPin,
        lock,
        unlock,
        createPin,
        changePin,
        verifyPin,
      }}
    >
      {children}
    </PinLockContext.Provider>
  )
}

export const usePinLock = () => {
  const context = useContext(PinLockContext)
  if (context === undefined) {
    throw new Error('usePinLock must be used within a PinLockProvider')
  }
  return context
}
