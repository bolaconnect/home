import React, { createContext, useContext, useState, ReactNode } from 'react'

interface PageContextType {
  pageTitle: string
  pageDescription?: string
  pageActions?: ReactNode
  filters?: ReactNode
  setPageTitle: (title: string) => void
  setPageDescription: (description?: string) => void
  setPageActions: (actions?: ReactNode) => void
  setFilters: (filters?: ReactNode) => void
}

const PageContext = createContext<PageContextType | undefined>(undefined)

export const usePage = () => {
  const context = useContext(PageContext)
  if (!context) {
    throw new Error('usePage must be used within PageProvider')
  }
  return context
}

interface PageProviderProps {
  children: ReactNode
}

export const PageProvider: React.FC<PageProviderProps> = ({ children }) => {
  const [pageTitle, setPageTitle] = useState('Dashboard')
  const [pageDescription, setPageDescription] = useState<string>()
  const [pageActions, setPageActions] = useState<ReactNode>()
  const [filters, setFilters] = useState<ReactNode>()

  return (
    <PageContext.Provider
      value={{
        pageTitle,
        pageDescription,
        pageActions,
        filters,
        setPageTitle,
        setPageDescription,
        setPageActions,
        setFilters,
      }}
    >
      {children}
    </PageContext.Provider>
  )
}
