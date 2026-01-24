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

export interface Mail {
  id: string
  email: string
  password: string
  twoFactorSecret?: string
  recoveryEmail?: string
  package?: string
  status: 'active' | 'inactive' | 'suspended'
  scheduledType?: 'date' | 'time'
  scheduledValue?: string
  note?: string
  isShared?: boolean
  userId: string
  createdAt: string
  updatedAt: string
}

// Get all mails for a user
export const getMails = async (userId: string): Promise<Mail[]> => {
  try {
    const q = query(
      collection(db, 'mails'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    )
    const querySnapshot = await getDocs(q)
    
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || doc.data().createdAt,
      updatedAt: doc.data().updatedAt?.toDate?.()?.toISOString() || doc.data().updatedAt,
    })) as Mail[]
  } catch (error) {
    console.error('Error getting mails:', error)
    throw error
  }
}

// Get a single mail
export const getMail = async (mailId: string): Promise<Mail | null> => {
  try {
    const mailDoc = await getDoc(doc(db, 'mails', mailId))
    
    if (!mailDoc.exists()) {
      return null
    }
    
    return {
      id: mailDoc.id,
      ...mailDoc.data(),
      createdAt: mailDoc.data().createdAt?.toDate?.()?.toISOString() || mailDoc.data().createdAt,
      updatedAt: mailDoc.data().updatedAt?.toDate?.()?.toISOString() || mailDoc.data().updatedAt,
    } as Mail
  } catch (error) {
    console.error('Error getting mail:', error)
    throw error
  }
}

// Create a new mail
export const createMail = async (userId: string, mailData: Omit<Mail, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const now = new Date().toISOString()
    const docRef = await addDoc(collection(db, 'mails'), {
      ...mailData,
      userId,
      createdAt: Timestamp.fromDate(new Date(now)),
      updatedAt: Timestamp.fromDate(new Date(now)),
    })
    
    return docRef.id
  } catch (error) {
    console.error('Error creating mail:', error)
    throw error
  }
}

// Update a mail
export const updateMail = async (mailId: string, mailData: Partial<Mail>): Promise<void> => {
  try {
    const { id, userId, createdAt, updatedAt, ...updateData } = mailData
    await updateDoc(doc(db, 'mails', mailId), {
      ...updateData,
      updatedAt: Timestamp.fromDate(new Date()),
    })
  } catch (error) {
    console.error('Error updating mail:', error)
    throw error
  }
}

// Delete a mail
export const deleteMail = async (mailId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'mails', mailId))
  } catch (error) {
    console.error('Error deleting mail:', error)
    throw error
  }
}

// Bulk create mails
export const bulkCreateMails = async (userId: string, mailsData: Omit<Mail, 'id' | 'userId' | 'createdAt' | 'updatedAt'>[]): Promise<string[]> => {
  try {
    const now = new Date().toISOString()
    const ids: string[] = []
    
    for (const mailData of mailsData) {
      const docRef = await addDoc(collection(db, 'mails'), {
        ...mailData,
        userId,
        createdAt: Timestamp.fromDate(new Date(now)),
        updatedAt: Timestamp.fromDate(new Date(now)),
      })
      ids.push(docRef.id)
    }
    
    return ids
  } catch (error) {
    console.error('Error bulk creating mails:', error)
    throw error
  }
}
