import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signInWithPopup,
  GoogleAuthProvider,
  signOut,
  updateProfile,
  User,
  UserCredential,
} from 'firebase/auth'
import { doc, setDoc, getDoc, updateDoc } from 'firebase/firestore'
import { auth, db } from '../config/firebase'

const googleProvider = new GoogleAuthProvider()

export interface UserData {
  id: string
  email: string
  name: string
  role: 'manager' | 'employee'
  createdAt: string
  updatedAt: string
}

// Register Manager
export const registerManager = async (
  email: string,
  password: string,
  name: string
): Promise<UserCredential> => {
  try {
    const userCredential = await createUserWithEmailAndPassword(auth, email, password)
    await updateProfile(userCredential.user, { displayName: name })
    
    // Create user document in Firestore
    const userData: UserData = {
      id: userCredential.user.uid,
      email: email,
      name: name,
      role: 'manager',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    }
    
    await setDoc(doc(db, 'users', userCredential.user.uid), userData)
    
    return userCredential
  } catch (error: any) {
    const errorMessage = error.code === 'auth/email-already-in-use' 
      ? 'Email đã được sử dụng'
      : error.code === 'auth/weak-password'
      ? 'Mật khẩu quá yếu'
      : error.message || 'Đăng ký thất bại'
    throw new Error(errorMessage)
  }
}

// Login Manager
export const loginManager = async (
  email: string,
  password: string
): Promise<UserCredential> => {
  try {
    const userCredential = await signInWithEmailAndPassword(auth, email, password)
    
    // Check if user exists in Firestore, if not create one
    const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid))
    if (!userDoc.exists()) {
      // Create user document if doesn't exist (for existing Firebase users)
      const userData: UserData = {
        id: userCredential.user.uid,
        email: userCredential.user.email || email,
        name: userCredential.user.displayName || email.split('@')[0],
        role: 'manager',
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      await setDoc(doc(db, 'users', userCredential.user.uid), userData)
    }
    
    return userCredential
  } catch (error: any) {
    const errorMessage = error.code === 'auth/user-not-found'
      ? 'Email không tồn tại'
      : error.code === 'auth/wrong-password'
      ? 'Mật khẩu không đúng'
      : error.code === 'auth/invalid-email'
      ? 'Email không hợp lệ'
      : error.message || 'Đăng nhập thất bại'
    throw new Error(errorMessage)
  }
}

// Login with Google
export const loginWithGoogle = async (): Promise<UserCredential> => {
  try {
    const userCredential = await signInWithPopup(auth, googleProvider)
    
    // Check if user exists in Firestore, if not create one
    const userDoc = await getDoc(doc(db, 'users', userCredential.user.uid))
    if (!userDoc.exists()) {
      const userData: UserData = {
        id: userCredential.user.uid,
        email: userCredential.user.email || '',
        name: userCredential.user.displayName || userCredential.user.email?.split('@')[0] || 'User',
        role: 'manager', // Default to manager for Google sign-in
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
      }
      await setDoc(doc(db, 'users', userCredential.user.uid), userData)
    }
    
    return userCredential
  } catch (error: any) {
    const errorMessage = error.code === 'auth/popup-closed-by-user'
      ? 'Đăng nhập bị hủy'
      : error.code === 'auth/popup-blocked'
      ? 'Popup bị chặn, vui lòng cho phép popup'
      : error.message || 'Đăng nhập với Google thất bại'
    throw new Error(errorMessage)
  }
}

// Login Employee (using username and code)
// Note: This doesn't use Firebase Auth, but verifies against Firestore
// The actual authentication is handled by verifyEmployeeLogin in employeesService
export const loginEmployee = async (
  username: string,
  code: string
): Promise<{ employee: any; userData: UserData }> => {
  try {
    const { verifyEmployeeLogin } = await import('./employeesService')
    const employee = await verifyEmployeeLogin(username, code)
    
    // Get user document
    const userDoc = await getDoc(doc(db, 'users', employee.userId))
    
    if (!userDoc.exists()) {
      throw new Error('Tài khoản không tồn tại')
    }
    
    const userData = userDoc.data() as UserData
    
    return { employee, userData }
  } catch (error: any) {
    throw new Error(error.message || 'Đăng nhập thất bại')
  }
}

// Get user data from Firestore
export const getUserData = async (userId: string): Promise<UserData | null> => {
  try {
    const userDoc = await getDoc(doc(db, 'users', userId))
    
    if (!userDoc.exists()) {
      return null
    }
    
    return userDoc.data() as UserData
  } catch (error) {
    console.error('Error getting user data:', error)
    return null
  }
}

// Update user profile
export const updateUserProfile = async (
  userId: string,
  data: Partial<UserData>
): Promise<void> => {
  try {
    await updateDoc(doc(db, 'users', userId), {
      ...data,
      updatedAt: new Date().toISOString(),
    })
  } catch (error: any) {
    throw new Error(error.message || 'Cập nhật thông tin thất bại')
  }
}

// Logout
export const logout = async (): Promise<void> => {
  try {
    await signOut(auth)
  } catch (error: any) {
    throw new Error(error.message || 'Đăng xuất thất bại')
  }
}

// Get current user
export const getCurrentUser = (): User | null => {
  return auth.currentUser
}
