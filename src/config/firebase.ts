import { initializeApp, getApps, FirebaseApp } from 'firebase/app'
import { getAuth, Auth } from 'firebase/auth'
import { getFirestore, Firestore } from 'firebase/firestore'
import { getStorage, FirebaseStorage } from 'firebase/storage'
import { getAnalytics, Analytics, isSupported } from 'firebase/analytics'

const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyAJy3B_Mxo7750oy5GCAn6pS3lY0qYhcZ4",
  authDomain: import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "manager-mmo.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "manager-mmo",
  storageBucket: import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "manager-mmo.firebasestorage.app",
  messagingSenderId: import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "338036084939",
  appId: import.meta.env.VITE_FIREBASE_APP_ID || "1:338036084939:web:d63b7f21ff1934e5db4b4e",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-L3VMVHLF21"
}

// Initialize Firebase
let app: FirebaseApp
if (getApps().length === 0) {
  app = initializeApp(firebaseConfig)
} else {
  app = getApps()[0]
}

// Initialize Firebase services
export const auth: Auth = getAuth(app)
export const db: Firestore = getFirestore(app)
export const storage: FirebaseStorage = getStorage(app)

// Initialize Analytics (only in browser environment)
let analytics: Analytics | null = null
if (typeof window !== 'undefined') {
  isSupported().then((supported) => {
    if (supported) {
      analytics = getAnalytics(app)
    }
  })
}

export { analytics }

export default app
