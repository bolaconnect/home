import {
  collection,
  doc,
  getDocs,
  getDoc,
  addDoc,
  updateDoc,
  deleteDoc,
  query,
  where,
  orderBy,
  Timestamp,
} from 'firebase/firestore'
import { db } from '../config/firebase'
import { generateCode } from '../utils/generateCode'

export interface Employee {
  id: string
  username: string
  code: string
  userId: string
  name: string
  email?: string
  isLocked: boolean
  isActive: boolean
  createdAt: string
  updatedAt: string
  createdBy: string
}

// Get all employees
export const getEmployees = async (): Promise<Employee[]> => {
  try {
    const q = query(
      collection(db, 'employees'),
      orderBy('createdAt', 'desc')
    )
    const querySnapshot = await getDocs(q)
    
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || doc.data().createdAt,
      updatedAt: doc.data().updatedAt?.toDate?.()?.toISOString() || doc.data().updatedAt,
    })) as Employee[]
  } catch (error) {
    console.error('Error getting employees:', error)
    throw error
  }
}

// Get a single employee
export const getEmployee = async (employeeId: string): Promise<Employee | null> => {
  try {
    const employeeDoc = await getDoc(doc(db, 'employees', employeeId))
    
    if (!employeeDoc.exists()) {
      return null
    }
    
    return {
      id: employeeDoc.id,
      ...employeeDoc.data(),
      createdAt: employeeDoc.data().createdAt?.toDate?.()?.toISOString() || employeeDoc.data().createdAt,
      updatedAt: employeeDoc.data().updatedAt?.toDate?.()?.toISOString() || employeeDoc.data().updatedAt,
    } as Employee
  } catch (error) {
    console.error('Error getting employee:', error)
    throw error
  }
}

// Get employee by username
export const getEmployeeByUsername = async (username: string): Promise<Employee | null> => {
  try {
    const q = query(
      collection(db, 'employees'),
      where('username', '==', username)
    )
    const querySnapshot = await getDocs(q)
    
    if (querySnapshot.empty) {
      return null
    }
    
    const doc = querySnapshot.docs[0]
    return {
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || doc.data().createdAt,
      updatedAt: doc.data().updatedAt?.toDate?.()?.toISOString() || doc.data().updatedAt,
    } as Employee
  } catch (error) {
    console.error('Error getting employee by username:', error)
    throw error
  }
}

// Create a new employee
export const createEmployee = async (
  employeeData: Omit<Employee, 'id' | 'code' | 'createdAt' | 'updatedAt' | 'isLocked' | 'isActive'>,
  createdBy: string
): Promise<{ id: string; code: string }> => {
  try {
    const code = generateCode() // Generate 16-character code
    const now = new Date().toISOString()
    
    const docRef = await addDoc(collection(db, 'employees'), {
      ...employeeData,
      code,
      isLocked: false,
      isActive: true,
      createdBy,
      createdAt: Timestamp.fromDate(new Date(now)),
      updatedAt: Timestamp.fromDate(new Date(now)),
    })
    
    return { id: docRef.id, code }
  } catch (error) {
    console.error('Error creating employee:', error)
    throw error
  }
}

// Update an employee
export const updateEmployee = async (
  employeeId: string,
  employeeData: Partial<Omit<Employee, 'id' | 'code' | 'createdAt' | 'updatedAt' | 'createdBy'>>
): Promise<void> => {
  try {
    await updateDoc(doc(db, 'employees', employeeId), {
      ...employeeData,
      updatedAt: Timestamp.fromDate(new Date()),
    })
  } catch (error) {
    console.error('Error updating employee:', error)
    throw error
  }
}

// Delete an employee (soft delete - set isActive to false)
export const deleteEmployee = async (employeeId: string): Promise<void> => {
  try {
    await updateDoc(doc(db, 'employees', employeeId), {
      isActive: false,
      updatedAt: Timestamp.fromDate(new Date()),
    })
  } catch (error) {
    console.error('Error deleting employee:', error)
    throw error
  }
}

// Lock an employee
export const lockEmployee = async (employeeId: string): Promise<void> => {
  try {
    await updateDoc(doc(db, 'employees', employeeId), {
      isLocked: true,
      updatedAt: Timestamp.fromDate(new Date()),
    })
  } catch (error) {
    console.error('Error locking employee:', error)
    throw error
  }
}

// Unlock an employee
export const unlockEmployee = async (employeeId: string): Promise<void> => {
  try {
    await updateDoc(doc(db, 'employees', employeeId), {
      isLocked: false,
      updatedAt: Timestamp.fromDate(new Date()),
    })
  } catch (error) {
    console.error('Error unlocking employee:', error)
    throw error
  }
}

// Reset employee code (generate new code)
export const resetEmployeeCode = async (employeeId: string): Promise<string> => {
  try {
    const newCode = generateCode()
    await updateDoc(doc(db, 'employees', employeeId), {
      code: newCode,
      updatedAt: Timestamp.fromDate(new Date()),
    })
    return newCode
  } catch (error) {
    console.error('Error resetting employee code:', error)
    throw error
  }
}

// Verify employee login and auto-generate new code
export const verifyEmployeeLogin = async (username: string, code: string): Promise<Employee> => {
  try {
    const employee = await getEmployeeByUsername(username)
    
    if (!employee) {
      throw new Error('Tên đăng nhập hoặc mã không đúng')
    }
    
    if (!employee.isActive) {
      throw new Error('Tài khoản đã bị vô hiệu hóa')
    }
    
    if (employee.isLocked) {
      throw new Error('Tài khoản đã bị khóa')
    }
    
    if (employee.code !== code) {
      throw new Error('Tên đăng nhập hoặc mã không đúng')
    }
    
    // Auto-generate new code after successful login
    const newCode = generateCode()
    await updateDoc(doc(db, 'employees', employee.id), {
      code: newCode,
      updatedAt: Timestamp.fromDate(new Date()),
    })
    
    // Return employee with new code (for reference, but don't expose it)
    return {
      ...employee,
      code: newCode,
    }
  } catch (error: any) {
    throw new Error(error.message || 'Đăng nhập thất bại')
  }
}
