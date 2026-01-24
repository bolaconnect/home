import React from 'react'
import { Navigate } from 'react-router-dom'
import { useAuth } from '../../contexts/AuthContext'

interface PublicRouteProps {
  children: React.ReactNode
  redirectTo?: string
}

const PublicRoute: React.FC<PublicRouteProps> = ({
  children,
  redirectTo = '/',
}) => {
  const { firebaseUser, employeeSession } = useAuth()

  // If authenticated (either Firebase user or employee session), redirect to dashboard
  if (firebaseUser || employeeSession) {
    return <Navigate to={redirectTo} replace />
  }

  return <>{children}</>
}

export default PublicRoute
