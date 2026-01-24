import React, { createContext, useContext, useState, useEffect } from 'react'
import { onAuthStateChanged, User } from 'firebase/auth'
import { auth } from '../config/firebase'
import { getUserData } from '../services/authService'
import { logout as firebaseLogout } from '../services/authService'

interface EmployeeSession {
  employeeId: string
  userId: string
  username: string
  name: string
  email: string
}

interface AuthContextType {
  userRole: 'manager' | 'employee' | null
  userName: string
  userEmail: string
  userId: string | null
  firebaseUser: User | null
  employeeSession: EmployeeSession | null
  setUserRole: (role: 'manager' | 'employee' | null) => void
  setUserInfo: (name: string, email: string) => void
  setEmployeeSession: (session: EmployeeSession | null) => void
  logout: () => Promise<void>
}

const AuthContext = createContext<AuthContextType | undefined>(undefined)

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within AuthProvider')
  }
  return context
}

interface AuthProviderProps {
  children: React.ReactNode
}

export const AuthProvider: React.FC<AuthProviderProps> = ({ children }) => {
  const [userRole, setUserRoleState] = useState<'manager' | 'employee' | null>(null)
  const [userName, setUserName] = useState('Người dùng')
  const [userEmail, setUserEmail] = useState('user@example.com')
  const [userId, setUserId] = useState<string | null>(null)
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null)
  const [employeeSession, setEmployeeSessionState] = useState<EmployeeSession | null>(null)
  const [isLoading, setIsLoading] = useState(true)


  useEffect(() => {
    // Load employee session from localStorage on mount
    const storedSession = localStorage.getItem('employeeSession')
    if (storedSession) {
      try {
        const session = JSON.parse(storedSession)
        setEmployeeSessionState(session)
        setUserRoleState('employee')
        setUserName(session.name)
        setUserEmail(session.email)
        setUserId(session.userId)
        setIsLoading(false)
        return
      } catch (error) {
        console.error('Error loading employee session:', error)
        localStorage.removeItem('employeeSession')
      }
    }

    // Listen to Firebase auth state changes (for manager login)
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      setIsLoading(true)
      
      if (user) {
        setFirebaseUser(user)
        setUserId(user.uid)
        
        // Get user data from Firestore
        const userData = await getUserData(user.uid)
        
        if (userData) {
          setUserRoleState(userData.role)
          setUserName(userData.name)
          setUserEmail(userData.email)
        } else {
          // Fallback to Firebase user data
          setUserRoleState('manager') // Default to manager
          setUserName(user.displayName || user.email?.split('@')[0] || 'User')
          setUserEmail(user.email || 'user@example.com')
        }
      } else {
        setFirebaseUser(null)
        setUserId(null)
        setUserRoleState(null)
        setUserName('Người dùng')
        setUserEmail('user@example.com')
      }
      
      setIsLoading(false)
    })

    return () => unsubscribe()
  }, [])

  const setUserRole = (role: 'manager' | 'employee' | null) => {
    setUserRoleState(role)
  }

  const setUserInfo = (name: string, email: string) => {
    setUserName(name)
    setUserEmail(email)
  }

  const setEmployeeSession = (session: EmployeeSession | null) => {
    setEmployeeSessionState(session)
    if (session) {
      localStorage.setItem('employeeSession', JSON.stringify(session))
      setUserRoleState('employee')
      setUserName(session.name)
      setUserEmail(session.email)
      setUserId(session.userId)
    } else {
      localStorage.removeItem('employeeSession')
    }
  }

  const logout = async () => {
    try {
      // If employee session exists, just clear it
      if (employeeSession) {
        setEmployeeSessionState(null)
        localStorage.removeItem('employeeSession')
        setUserRoleState(null)
        setUserName('Người dùng')
        setUserEmail('user@example.com')
        setUserId(null)
      } else {
        // Firebase logout for manager
        await firebaseLogout()
        setUserRoleState(null)
        setUserName('Người dùng')
        setUserEmail('user@example.com')
        setUserId(null)
        setFirebaseUser(null)
      }
    } catch (error) {
      console.error('Logout error:', error)
    }
  }

  // Show loading state while checking auth
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background-secondary">
        <div className="text-center">
          <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-sm text-text-secondary">Đang tải...</p>
        </div>
      </div>
    )
  }

  return (
    <AuthContext.Provider
      value={{
        userRole,
        userName,
        userEmail,
        userId,
        firebaseUser,
        employeeSession,
        setUserRole,
        setUserInfo,
        setEmployeeSession,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  )
}
