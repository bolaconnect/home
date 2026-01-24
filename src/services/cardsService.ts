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

export interface Card {
  id: string
  cardNumber: string
  expiryDate: string
  cvv: string
  cardholderName: string
  status: 'add' | 'payment'
  package?: string
  scheduledType?: 'date' | 'time'
  scheduledValue?: string
  note?: string
  isShared?: boolean
  userId: string
  createdAt: string
  updatedAt: string
}

// Get all cards for a user
export const getCards = async (userId: string): Promise<Card[]> => {
  try {
    const q = query(
      collection(db, 'cards'),
      where('userId', '==', userId),
      orderBy('createdAt', 'desc')
    )
    const querySnapshot = await getDocs(q)
    
    return querySnapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
      createdAt: doc.data().createdAt?.toDate?.()?.toISOString() || doc.data().createdAt,
      updatedAt: doc.data().updatedAt?.toDate?.()?.toISOString() || doc.data().updatedAt,
    })) as Card[]
  } catch (error) {
    console.error('Error getting cards:', error)
    throw error
  }
}

// Get a single card
export const getCard = async (cardId: string): Promise<Card | null> => {
  try {
    const cardDoc = await getDoc(doc(db, 'cards', cardId))
    
    if (!cardDoc.exists()) {
      return null
    }
    
    return {
      id: cardDoc.id,
      ...cardDoc.data(),
      createdAt: cardDoc.data().createdAt?.toDate?.()?.toISOString() || cardDoc.data().createdAt,
      updatedAt: cardDoc.data().updatedAt?.toDate?.()?.toISOString() || cardDoc.data().updatedAt,
    } as Card
  } catch (error) {
    console.error('Error getting card:', error)
    throw error
  }
}

// Create a new card
export const createCard = async (userId: string, cardData: Omit<Card, 'id' | 'userId' | 'createdAt' | 'updatedAt'>): Promise<string> => {
  try {
    const now = new Date().toISOString()
    const docRef = await addDoc(collection(db, 'cards'), {
      ...cardData,
      userId,
      createdAt: Timestamp.fromDate(new Date(now)),
      updatedAt: Timestamp.fromDate(new Date(now)),
    })
    
    return docRef.id
  } catch (error) {
    console.error('Error creating card:', error)
    throw error
  }
}

// Update a card
export const updateCard = async (cardId: string, cardData: Partial<Card>): Promise<void> => {
  try {
    const { id, userId, createdAt, updatedAt, ...updateData } = cardData
    await updateDoc(doc(db, 'cards', cardId), {
      ...updateData,
      updatedAt: Timestamp.fromDate(new Date()),
    })
  } catch (error) {
    console.error('Error updating card:', error)
    throw error
  }
}

// Delete a card
export const deleteCard = async (cardId: string): Promise<void> => {
  try {
    await deleteDoc(doc(db, 'cards', cardId))
  } catch (error) {
    console.error('Error deleting card:', error)
    throw error
  }
}

// Bulk create cards
export const bulkCreateCards = async (userId: string, cardsData: Omit<Card, 'id' | 'userId' | 'createdAt' | 'updatedAt'>[]): Promise<string[]> => {
  try {
    const now = new Date().toISOString()
    const ids: string[] = []
    
    for (const cardData of cardsData) {
      const docRef = await addDoc(collection(db, 'cards'), {
        ...cardData,
        userId,
        createdAt: Timestamp.fromDate(new Date(now)),
        updatedAt: Timestamp.fromDate(new Date(now)),
      })
      ids.push(docRef.id)
    }
    
    return ids
  } catch (error) {
    console.error('Error bulk creating cards:', error)
    throw error
  }
}
