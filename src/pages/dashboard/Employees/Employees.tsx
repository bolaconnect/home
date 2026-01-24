import React, { useState, useEffect, useMemo } from 'react'
import DashboardLayout from '../../../components/layout/DashboardLayout'
import { usePage } from '../../../contexts/PageContext'
import { useAuth } from '../../../contexts/AuthContext'
import { useConfirm } from '../../../contexts/ConfirmContext'
import { useToast } from '../../../components/ui/Toast'
import Button from '../../../components/ui/Button'
import Badge from '../../../components/ui/Badge'
import Dropdown from '../../../components/ui/Dropdown'
import EmptyState from '../../../components/ui/EmptyState'
import Checkbox from '../../../components/ui/Checkbox'
import CreateEmployeeModal from './components/CreateEmployeeModal'
import EditEmployeeModal from './components/EditEmployeeModal'
import {
  getEmployees,
  createEmployee,
  updateEmployee,
  deleteEmployee,
  lockEmployee,
  unlockEmployee,
  resetEmployeeCode,
  Employee as EmployeeType,
} from '../../../services/employeesService'
import { createUserWithEmailAndPassword, updateProfile } from 'firebase/auth'
import { doc, setDoc } from 'firebase/firestore'
import { auth, db } from '../../../config/firebase'
import { PlusIcon, EditIcon, TrashIcon, LockIcon, MoreVerticalIcon, EmployeeIcon, SearchIcon } from '../../../components/icons'

const Employees: React.FC = () => {
  const { setPageTitle, setPageDescription, setPageActions, setFilters } = usePage()
  const { userId } = useAuth()
  const { confirm } = useConfirm()
  const { show: showToast } = useToast()
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false)
  const [filterStatus, setFilterStatus] = useState<'all' | 'active' | 'inactive'>('all')
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedIds, setSelectedIds] = useState<Set<string>>(new Set())
  const [isEditModalOpen, setIsEditModalOpen] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<EmployeeType | null>(null)
  const [employees, setEmployees] = useState<EmployeeType[]>([])
  const [isLoading, setIsLoading] = useState(true)

  // Load employees from Firebase
  useEffect(() => {
    const loadEmployees = async () => {
      try {
        setIsLoading(true)
        const data = await getEmployees()
        setEmployees(data)
      } catch (error) {
        console.error('Error loading employees:', error)
        showToast('Không thể tải danh sách nhân viên', 'error')
      } finally {
        setIsLoading(false)
      }
    }

    loadEmployees()
  }, [showToast])

  const handleCreateEmployee = async (data: any) => {
    if (!userId) return

    try {
      // Create Firebase Auth user with email (if provided) or generate one
      const email = data.email || `${data.username}@employee.local`
      const tempPassword = `Temp${Math.random().toString(36).slice(-12)}!`
      
      let firebaseUserId: string
      try {
        const userCredential = await createUserWithEmailAndPassword(auth, email, tempPassword)
        firebaseUserId = userCredential.user.uid
        await updateProfile(userCredential.user, { displayName: data.username })
      } catch (error: any) {
        // If email already exists, generate unique email
        if (error.code === 'auth/email-already-in-use') {
          const uniqueEmail = `${data.username}_${Date.now()}@employee.local`
          const userCredential = await createUserWithEmailAndPassword(auth, uniqueEmail, tempPassword)
          firebaseUserId = userCredential.user.uid
          await updateProfile(userCredential.user, { displayName: data.username })
        } else {
          throw error
        }
      }

      // Create user document in Firestore
      await setDoc(doc(db, 'users', firebaseUserId), {
        id: firebaseUserId,
        email: email,
        name: data.username,
        role: 'employee',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      })

      // Create employee document
      const { id, code } = await createEmployee(
        {
          username: data.username,
          userId: firebaseUserId,
          name: data.username,
          email: data.email || undefined,
        },
        userId
      )

      // Reload employees
      const updatedEmployees = await getEmployees()
      setEmployees(updatedEmployees)

      showToast(`Đã tạo nhân viên thành công. Mã truy cập: ${code}`, 'success')
    } catch (error: any) {
      console.error('Error creating employee:', error)
      showToast(error.message || 'Không thể tạo nhân viên', 'error')
    }
  }

  const handleEditEmployee = async (data: any) => {
    if (!data.id) return

    try {
      await updateEmployee(data.id, {
        username: data.username,
        email: data.email || undefined,
      })

      // Reload employees
      const updatedEmployees = await getEmployees()
      setEmployees(updatedEmployees)

      showToast('Đã cập nhật nhân viên thành công', 'success')
    } catch (error: any) {
      console.error('Error updating employee:', error)
      showToast(error.message || 'Không thể cập nhật nhân viên', 'error')
    }
  }

  const handleDeleteEmployee = async (employeeId: string) => {
    const confirmed = await confirm({
      title: 'Vô hiệu hóa nhân viên',
      message: 'Bạn có chắc chắn muốn vô hiệu hóa nhân viên này? Nhân viên sẽ không thể đăng nhập nữa.',
      confirmText: 'Vô hiệu hóa',
      cancelText: 'Hủy',
      variant: 'danger',
    })

    if (confirmed) {
      try {
        await deleteEmployee(employeeId)
        
        // Reload employees
        const updatedEmployees = await getEmployees()
        setEmployees(updatedEmployees)

        showToast('Đã vô hiệu hóa nhân viên thành công', 'success')
      } catch (error: any) {
        console.error('Error deleting employee:', error)
        showToast(error.message || 'Không thể vô hiệu hóa nhân viên', 'error')
      }
    }
  }

  const handleResetCode = async (employeeId: string) => {
    const confirmed = await confirm({
      title: 'Đặt lại mã truy cập',
      message: 'Bạn có chắc chắn muốn đặt lại mã truy cập? Mã cũ sẽ không còn hiệu lực.',
      confirmText: 'Đặt lại',
      cancelText: 'Hủy',
      variant: 'warning',
    })

    if (confirmed) {
      try {
        const newCode = await resetEmployeeCode(employeeId)
        
        // Reload employees
        const updatedEmployees = await getEmployees()
        setEmployees(updatedEmployees)

        showToast(`Đã đặt lại mã thành công. Mã mới: ${newCode}`, 'success')
      } catch (error: any) {
        console.error('Error resetting code:', error)
        showToast(error.message || 'Không thể đặt lại mã', 'error')
      }
    }
  }

  const handleLock = async (employeeId: string) => {
    try {
      await lockEmployee(employeeId)
      
      // Reload employees
      const updatedEmployees = await getEmployees()
      setEmployees(updatedEmployees)

      showToast('Đã khóa nhân viên thành công', 'success')
    } catch (error: any) {
      console.error('Error locking employee:', error)
      showToast(error.message || 'Không thể khóa nhân viên', 'error')
    }
  }

  const handleUnlock = async (employeeId: string) => {
    try {
      await unlockEmployee(employeeId)
      
      // Reload employees
      const updatedEmployees = await getEmployees()
      setEmployees(updatedEmployees)

      showToast('Đã mở khóa nhân viên thành công', 'success')
    } catch (error: any) {
      console.error('Error unlocking employee:', error)
      showToast(error.message || 'Không thể mở khóa nhân viên', 'error')
    }
  }

  const handleEdit = (employee: EmployeeType) => {
    setSelectedEmployee(employee)
    setIsEditModalOpen(true)
  }

  const formatDate = (dateString: string) => {
    const date = new Date(dateString)
    return date.toLocaleDateString('vi-VN')
  }

  const filteredEmployees = useMemo(() => {
    return employees.filter(emp => {
      if (filterStatus === 'active' && !emp.isActive) return false
      if (filterStatus === 'inactive' && emp.isActive) return false
      if (searchQuery) {
        const query = searchQuery.toLowerCase()
        const matchesUsername = emp.username.toLowerCase().includes(query)
        const matchesEmail = emp.email?.toLowerCase().includes(query)
        const matchesCode = emp.code?.toLowerCase().includes(query)
        if (!matchesUsername && !matchesEmail && !matchesCode) return false
      }
      return true
    })
  }, [employees, filterStatus, searchQuery])

  const handleSelectAll = (checked: boolean) => {
    if (checked) {
      setSelectedIds(new Set(filteredEmployees.map(emp => emp.id)))
    } else {
      setSelectedIds(new Set())
    }
  }

  const handleSelectOne = (id: string, checked: boolean) => {
    const newSelected = new Set(selectedIds)
    if (checked) {
      newSelected.add(id)
    } else {
      newSelected.delete(id)
    }
    setSelectedIds(newSelected)
  }

  const isAllSelected = filteredEmployees.length > 0 && filteredEmployees.every(emp => selectedIds.has(emp.id))
  const isIndeterminate = selectedIds.size > 0 && selectedIds.size < filteredEmployees.length

  useEffect(() => {
    setPageTitle('Quản lý nhân viên')
    setPageDescription('Tạo và quản lý tài khoản nhân viên')
    setPageActions(undefined)
    setFilters(
      <div className="flex items-center gap-3 flex-wrap">
        <div className="relative flex-1 min-w-[200px] max-w-md">
          <SearchIcon
            size={18}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-text-tertiary pointer-events-none"
          />
          <input
            type="text"
            placeholder="Tìm kiếm tên, email, mã truy cập..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-9 pl-10 pr-3 text-sm bg-white border border-border-tertiary rounded-lg text-text-primary placeholder:text-text-tertiary focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
          />
        </div>
        <select
          value={filterStatus}
          onChange={(e) => setFilterStatus(e.target.value as 'all' | 'active' | 'inactive')}
          className="px-3 py-1.5 text-sm border border-border-tertiary rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary/20 focus:border-primary"
        >
          <option value="all">Tất cả trạng thái</option>
          <option value="active">Active</option>
          <option value="inactive">Inactive</option>
        </select>
        <div className="flex items-center gap-2 ml-auto">
          <Button variant="primary" size="sm" onClick={() => setIsCreateModalOpen(true)}>
            <PlusIcon size={18} className="mr-1.5" />
            Thêm nhân viên
          </Button>
        </div>
      </div>
    )
    return () => {
      setPageTitle('Dashboard')
      setPageDescription(undefined)
      setPageActions(undefined)
      setFilters(undefined)
    }
  }, [setPageTitle, setPageDescription, setPageActions, setFilters, filterStatus, searchQuery])

  const handleBulkDelete = async () => {
    const confirmed = await confirm({
      title: 'Vô hiệu hóa nhiều nhân viên',
      message: `Bạn có chắc chắn muốn vô hiệu hóa ${selectedIds.size} nhân viên đã chọn?`,
      confirmText: 'Vô hiệu hóa',
      cancelText: 'Hủy',
      variant: 'danger',
    })

    if (confirmed) {
      try {
        for (const id of selectedIds) {
          await deleteEmployee(id)
        }
        
        // Reload employees
        const updatedEmployees = await getEmployees()
        setEmployees(updatedEmployees)
        setSelectedIds(new Set())

        showToast(`Đã vô hiệu hóa ${selectedIds.size} nhân viên thành công`, 'success')
      } catch (error: any) {
        console.error('Error bulk deleting employees:', error)
        showToast(error.message || 'Không thể vô hiệu hóa nhân viên', 'error')
      }
    }
  }

  const handleBulkLock = async () => {
    try {
      for (const id of selectedIds) {
        await lockEmployee(id)
      }
      
      // Reload employees
      const updatedEmployees = await getEmployees()
      setEmployees(updatedEmployees)
      setSelectedIds(new Set())

      showToast(`Đã khóa ${selectedIds.size} nhân viên thành công`, 'success')
    } catch (error: any) {
      console.error('Error bulk locking employees:', error)
      showToast(error.message || 'Không thể khóa nhân viên', 'error')
    }
  }

  const handleBulkUnlock = async () => {
    try {
      for (const id of selectedIds) {
        await unlockEmployee(id)
      }
      
      // Reload employees
      const updatedEmployees = await getEmployees()
      setEmployees(updatedEmployees)
      setSelectedIds(new Set())

      showToast(`Đã mở khóa ${selectedIds.size} nhân viên thành công`, 'success')
    } catch (error: any) {
      console.error('Error bulk unlocking employees:', error)
      showToast(error.message || 'Không thể mở khóa nhân viên', 'error')
    }
  }

  if (isLoading) {
    return (
      <DashboardLayout>
        <div className="w-full flex items-center justify-center py-12">
          <div className="text-center">
            <div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="text-sm text-text-secondary">Đang tải...</p>
          </div>
        </div>
      </DashboardLayout>
    )
  }

  return (
    <DashboardLayout>
      <div className="w-full">
        {/* Bulk Actions Toolbar - Gmail style */}
        {selectedIds.size > 0 && (
          <div className="bg-primary/10 border border-primary/20 rounded-xl px-4 py-3 mb-4 flex items-center justify-between shadow-sm">
            <div className="flex items-center gap-4">
              <span className="text-sm font-medium text-text-primary">
                Đã chọn {selectedIds.size} nhân viên
              </span>
              <div className="h-4 w-px bg-border-tertiary" />
              <div className="flex items-center gap-2">
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleBulkUnlock}
                  className="text-xs"
                >
                  <LockIcon size={14} className="mr-1.5" />
                  Mở khóa
                </Button>
                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleBulkLock}
                  className="text-xs"
                >
                  <LockIcon size={14} className="mr-1.5" />
                  Khóa
                </Button>
                <Button
                  variant="danger"
                  size="sm"
                  onClick={handleBulkDelete}
                  className="text-xs"
                >
                  <TrashIcon size={14} className="mr-1.5" />
                  Vô hiệu
                </Button>
              </div>
            </div>
            <button
              onClick={() => setSelectedIds(new Set())}
              className="text-sm text-text-secondary hover:text-text-primary transition-colors"
            >
              Bỏ chọn
            </button>
          </div>
        )}

        {/* Table or Empty State */}
        {filteredEmployees.length === 0 ? (
          <div className="bg-white border border-border-tertiary rounded-xl">
            <EmptyState
              icon={<EmployeeIcon size={64} />}
              title="Chưa có nhân viên"
              description="Bắt đầu bằng cách thêm nhân viên đầu tiên"
              actionLabel="Thêm nhân viên"
              onAction={() => setIsCreateModalOpen(true)}
            />
          </div>
        ) : (
          <div className="bg-white border border-border-tertiary rounded-xl overflow-hidden shadow-sm">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-background-secondary border-b border-border-tertiary">
                  <tr>
                    <th className="px-5 py-3 text-center text-xs font-medium uppercase tracking-wider text-text-secondary w-[3%]">
                      <Checkbox
                        checked={isAllSelected}
                        ref={(input) => {
                          if (input) input.indeterminate = isIndeterminate
                        }}
                        onChange={(e) => handleSelectAll(e.target.checked)}
                        className="justify-center"
                      />
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Người dùng
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Email
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Mã truy cập
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Trạng thái
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Khóa
                    </th>
                    <th className="px-5 py-3 text-left text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Ngày tạo
                    </th>
                    <th className="px-5 py-3 text-right text-xs font-medium uppercase tracking-wider text-text-secondary">
                      Thao tác
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border-tertiary">
                  {filteredEmployees.map((employee) => (
                    <tr
                      key={employee.id}
                      className="hover:bg-background-secondary transition-colors"
                    >
                      <td className="px-5 py-4 whitespace-nowrap text-center">
                        <Checkbox
                          checked={selectedIds.has(employee.id)}
                          onChange={(e) => handleSelectOne(employee.id, e.target.checked)}
                          className="justify-center"
                        />
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 rounded-full bg-background-tertiary flex items-center justify-center mr-3">
                            <span className="text-text-primary font-medium text-sm">
                              {employee.username.charAt(0).toUpperCase()}
                            </span>
                          </div>
                          <span className="text-base text-text-primary font-medium">
                            {employee.username}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className="text-base text-text-primary">
                          {employee.email || '-'}
                        </span>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className="text-sm font-mono text-text-primary">
                          {employee.code || '-'}
                        </span>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <Badge
                          variant={employee.isActive ? 'success' : 'default'}
                          dot
                        >
                          {employee.isActive ? 'Active' : 'Inactive'}
                        </Badge>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        {employee.isLocked ? (
                          <Badge variant="error" dot>
                            Đã khóa
                          </Badge>
                        ) : (
                          <Badge variant="success" dot>
                            Mở
                          </Badge>
                        )}
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap">
                        <span className="text-sm text-text-secondary">
                          {formatDate(employee.createdAt)}
                        </span>
                      </td>
                      <td className="px-5 py-4 whitespace-nowrap text-right">
                        <Dropdown
                          trigger={
                            <button className="w-8 h-8 flex items-center justify-center rounded-lg hover:bg-background-secondary transition-colors text-text-secondary hover:text-text-primary">
                              <MoreVerticalIcon size={20} />
                            </button>
                          }
                          items={[
                            {
                              label: 'Chỉnh sửa',
                              icon: EditIcon,
                              onClick: () => handleEdit(employee),
                            },
                            {
                              label: employee.isLocked ? 'Mở khóa' : 'Khóa đăng nhập',
                              icon: LockIcon,
                              onClick: () =>
                                employee.isLocked
                                  ? handleUnlock(employee.id)
                                  : handleLock(employee.id),
                              danger: !employee.isLocked,
                            },
                            {
                              label: 'Đặt lại mã',
                              icon: LockIcon,
                              onClick: () => handleResetCode(employee.id),
                            },
                            {
                              label: 'Vô hiệu hóa',
                              icon: TrashIcon,
                              onClick: () => handleDeleteEmployee(employee.id),
                              danger: true,
                            },
                          ]}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Modals */}
        <CreateEmployeeModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onSubmit={handleCreateEmployee}
        />

        <EditEmployeeModal
          isOpen={isEditModalOpen}
          onClose={() => {
            setIsEditModalOpen(false)
            setSelectedEmployee(null)
          }}
          employee={selectedEmployee}
          onSubmit={handleEditEmployee}
          onResetCode={handleResetCode}
        />
      </div>
    </DashboardLayout>
  )
}

export default Employees
