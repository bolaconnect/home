import React, { useState, useRef, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { usePinLock } from '../../contexts/PinLockContext'

interface DropdownItem {
  label: string
  icon?: React.ComponentType<{ className?: string; size?: number }>
  onClick: () => void
  danger?: boolean
}

interface DropdownProps {
  trigger: React.ReactNode
  items: DropdownItem[]
  align?: 'left' | 'right'
  header?: React.ReactNode
}

const Dropdown: React.FC<DropdownProps> = ({
  trigger,
  items,
  align = 'right',
  header,
}) => {
  const { isLocked } = usePinLock()
  const [isOpen, setIsOpen] = useState(false)
  const [position, setPosition] = useState({ top: 0, left: 0, right: 0 })
  const triggerRef = useRef<HTMLDivElement>(null)
  const menuRef = useRef<HTMLDivElement>(null)

  // Close dropdown if locked
  useEffect(() => {
    if (isLocked && isOpen) {
      setIsOpen(false)
    }
  }, [isLocked, isOpen])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node) &&
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false)
      }
    }

    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      updatePosition()
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen])

  useEffect(() => {
    if (isOpen) {
      const handleScroll = () => updatePosition()
      const handleResize = () => updatePosition()
      
      window.addEventListener('scroll', handleScroll, true)
      window.addEventListener('resize', handleResize)
      
      return () => {
        window.removeEventListener('scroll', handleScroll, true)
        window.removeEventListener('resize', handleResize)
      }
    }
  }, [isOpen])

  const updatePosition = () => {
    if (triggerRef.current) {
      const rect = triggerRef.current.getBoundingClientRect()
      if (align === 'right') {
        setPosition({
          top: rect.bottom + 8,
          right: window.innerWidth - rect.right,
          left: 0,
        })
      } else {
        setPosition({
          top: rect.bottom + 8,
          left: rect.left,
          right: 0,
        })
      }
    }
  }

  const handleItemClick = (item: DropdownItem) => {
    item.onClick()
    setIsOpen(false)
  }

  const handleToggle = () => {
    if (isLocked) return // Prevent opening when locked
    setIsOpen(!isOpen)
  }

  return (
    <>
      <div className="relative" ref={triggerRef} onClick={handleToggle}>
        {trigger}
      </div>
      {isOpen &&
        createPortal(
          <div
            ref={menuRef}
            className="fixed z-[9999] w-48 bg-white rounded-lg shadow-lg border border-border-tertiary"
            style={{ display: isLocked ? 'none' : 'block' }}
            style={{
              top: `${position.top}px`,
              ...(align === 'right' ? { right: `${position.right}px` } : { left: `${position.left}px` }),
            }}
          >
            {header && (
              <div className="px-3 py-2 border-b border-border-tertiary bg-background-secondary/60">
                {header}
              </div>
            )}
            <div className="py-1">
              {items.map((item, index) => {
                const Icon = item.icon
                return (
                  <button
                    key={index}
                    onClick={() => handleItemClick(item)}
                    className={`
                      w-full flex items-center px-4 py-2 text-sm transition-colors
                      ${
                        item.danger
                          ? 'text-error hover:bg-error/10'
                          : 'text-text-primary hover:bg-background-secondary'
                      }
                    `}
                  >
                    {Icon && <Icon size={16} className="mr-3" />}
                    <span>{item.label}</span>
                  </button>
                )
              })}
            </div>
          </div>,
          document.body
        )}
    </>
  )
}

export default Dropdown
