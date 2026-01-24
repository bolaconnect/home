import React from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'
import Unauthorized from './Unauthorized'

interface ProtectedRouteProps {
  children: React.ReactNode
  requiredRole?: 'manager' | 'employee'
  allowRoles?: ('manager' | 'employee')[]
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({
  children,
  requiredRole,
  allowRoles,
}) => {
  const { userRole, firebaseUser, employeeSession } = useAuth()
  const location = useLocation()

  // Check if authenticated (either Firebase user or employee session)
  const isAuthenticated = firebaseUser || employeeSession

  // Not authenticated - redirect to login
  if (!isAuthenticated) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // No role assigned - redirect to login
  if (!userRole) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // Check role requirements
  if (requiredRole && userRole !== requiredRole) {
    return <Unauthorized />
  }

  // Check allowed roles
  if (allowRoles && !allowRoles.includes(userRole)) {
    return <Unauthorized />
  }

  return <>{children}</>
}

export default ProtectedRoute
