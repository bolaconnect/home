import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { SidebarProvider } from './contexts/SidebarContext'
import { AuthProvider } from './contexts/AuthContext'
import { PageProvider } from './contexts/PageContext'
import { PinLockProvider } from './contexts/PinLockContext'
import { ConfirmProvider } from './contexts/ConfirmContext'
import ProtectedRoute from './components/auth/ProtectedRoute'
import PublicRoute from './components/auth/PublicRoute'
import RegisterManager from './pages/auth/RegisterManager'
import LoginManager from './pages/auth/LoginManager'
import LoginEmployee from './pages/auth/LoginEmployee'
import LoginType from './pages/auth/LoginType'
import ForgotPassword from './pages/auth/ForgotPassword'
import Dashboard from './pages/dashboard/Dashboard'
import Cards from './pages/dashboard/Cards'
import Mails from './pages/dashboard/Mails'
import Shared from './pages/dashboard/Shared/Shared'
import Employees from './pages/dashboard/Employees/Employees'
import Apps from './pages/dashboard/Apps/Apps'
import Threshold from './pages/dashboard/Threshold/Threshold'
import Data533 from './pages/dashboard/Data533/Data533'
import Profile from './pages/dashboard/Profile/Profile'
import ChangePassword from './pages/dashboard/ChangePassword/ChangePassword'

function App() {
  return (
      <BrowserRouter>
        <AuthProvider>
          <SidebarProvider>
            <PageProvider>
              <PinLockProvider>
                <ConfirmProvider>
                  <Routes>
                    {/* Public Routes - Only accessible when NOT logged in */}
                    <Route path="/login-redirect" element={<Navigate to="/login" replace />} />
                    <Route
                      path="/login"
                      element={
                        <PublicRoute>
                          <LoginType />
                        </PublicRoute>
                      }
                    />
                    <Route
                      path="/register/manager"
                      element={
                        <PublicRoute>
                          <RegisterManager />
                        </PublicRoute>
                      }
                    />
                    <Route
                      path="/login/manager"
                      element={
                        <PublicRoute>
                          <LoginManager />
                        </PublicRoute>
                      }
                    />
                    <Route
                      path="/login/employee"
                      element={
                        <PublicRoute>
                          <LoginEmployee />
                        </PublicRoute>
                      }
                    />
                    <Route
                      path="/forgot-password"
                      element={
                        <PublicRoute>
                          <ForgotPassword />
                        </PublicRoute>
                      }
                    />

                    {/* Protected Routes - Require authentication */}
                    <Route
                      path="/"
                      element={
                        <ProtectedRoute>
                          <Dashboard />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/cards"
                      element={
                        <ProtectedRoute>
                          <Cards />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/mails"
                      element={
                        <ProtectedRoute>
                          <Mails />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/shared"
                      element={
                        <ProtectedRoute>
                          <Shared />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/threshold"
                      element={
                        <ProtectedRoute>
                          <Threshold />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/533"
                      element={
                        <ProtectedRoute>
                          <Data533 />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/profile"
                      element={
                        <ProtectedRoute>
                          <Profile />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/change-password"
                      element={
                        <ProtectedRoute>
                          <ChangePassword />
                        </ProtectedRoute>
                      }
                    />

                    {/* Manager Only Routes */}
                    <Route
                      path="/employees"
                      element={
                        <ProtectedRoute requiredRole="manager">
                          <Employees />
                        </ProtectedRoute>
                      }
                    />
                    <Route
                      path="/apps"
                      element={
                        <ProtectedRoute requiredRole="manager">
                          <Apps />
                        </ProtectedRoute>
                      }
                    />

                    {/* 404 - Redirect to home if logged in, otherwise to login */}
                    <Route path="*" element={<Navigate to="/" replace />} />
                  </Routes>
                </ConfirmProvider>
              </PinLockProvider>
            </PageProvider>
          </SidebarProvider>
        </AuthProvider>
      </BrowserRouter>
  )
}

export default App
