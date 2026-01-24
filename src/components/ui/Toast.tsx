import React, { useEffect, useState } from 'react'
import { createPortal } from 'react-dom'
import { XIcon } from '../icons'

export type ToastType = 'success' | 'error' | 'warning' | 'info'

export interface Toast {
  id: string
  message: string
  type: ToastType
  duration?: number
}

interface ToastItemProps {
  toast: Toast
  onClose: (id: string) => void
}

const ToastItem: React.FC<ToastItemProps> = ({ toast, onClose }) => {
  const [isVisible, setIsVisible] = useState(false)

  useEffect(() => {
    // Trigger animation
    setTimeout(() => setIsVisible(true), 10)

    // Auto dismiss
    const timer = setTimeout(() => {
      setIsVisible(false)
      setTimeout(() => onClose(toast.id), 300)
    }, toast.duration || 4000)

    return () => clearTimeout(timer)
  }, [toast.id, toast.duration, onClose])

  const typeStyles = {
    success: 'bg-success/10 border-success/20 text-success',
    error: 'bg-error/10 border-error/20 text-error',
    warning: 'bg-warning/10 border-warning/20 text-warning',
    info: 'bg-primary/10 border-primary/20 text-primary',
  }

  return (
    <div
      className={`
        flex items-center justify-between gap-4 px-4 py-3 rounded-lg border
        min-w-[300px] max-w-[500px] shadow-lg bg-white
        transition-all duration-300
        ${typeStyles[toast.type]}
        ${isVisible ? 'translate-x-0 opacity-100' : 'translate-x-full opacity-0'}
      `}
    >
      <span className="text-sm font-medium flex-1">{toast.message}</span>
      <button
        onClick={() => {
          setIsVisible(false)
          setTimeout(() => onClose(toast.id), 300)
        }}
        className="text-text-secondary hover:text-text-primary transition-colors"
      >
        <XIcon size={16} />
      </button>
    </div>
  )
}

interface ToastContainerProps {
  toasts: Toast[]
  onClose: (id: string) => void
}

const ToastContainer: React.FC<ToastContainerProps> = ({ toasts, onClose }) => {
  if (toasts.length === 0) return null

  return createPortal(
    <div className="fixed top-4 right-4 z-[10000] flex flex-col gap-2">
      {toasts.map((toast) => (
        <ToastItem key={toast.id} toast={toast} onClose={onClose} />
      ))}
    </div>,
    document.body
  )
}

// Toast Manager
class ToastManager {
  private toasts: Toast[] = []
  private listeners: Array<(toasts: Toast[]) => void> = []
  private idCounter = 0

  subscribe(listener: (toasts: Toast[]) => void) {
    this.listeners.push(listener)
    return () => {
      this.listeners = this.listeners.filter((l) => l !== listener)
    }
  }

  private notify() {
    this.listeners.forEach((listener) => listener([...this.toasts]))
  }

  show(message: string, type: ToastType = 'info', duration?: number) {
    const id = `toast-${++this.idCounter}`
    const toast: Toast = { id, message, type, duration }
    this.toasts.push(toast)
    this.notify()
    return id
  }

  close(id: string) {
    this.toasts = this.toasts.filter((t) => t.id !== id)
    this.notify()
  }

  getToasts() {
    return [...this.toasts]
  }
}

export const toastManager = new ToastManager()

// Hook
export const useToast = () => {
  const [toasts, setToasts] = useState<Toast[]>([])

  useEffect(() => {
    const unsubscribe = toastManager.subscribe(setToasts)
    return unsubscribe
  }, [])

  const show = (message: string, type: ToastType = 'info', duration?: number) => {
    return toastManager.show(message, type, duration)
  }

  const close = (id: string) => {
    toastManager.close(id)
  }

  return {
    toasts,
    show,
    close,
    ToastContainer: () => <ToastContainer toasts={toasts} onClose={close} />,
  }
}

export default ToastContainer
