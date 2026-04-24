import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth'
import { doc, setDoc, getDoc, serverTimestamp } from 'firebase/firestore'
import { auth, db } from './config'
 
export const signUp = async ({ name, email, password, role = 'user' }) => {
  const cred = await createUserWithEmailAndPassword(auth, email, password)
  await updateProfile(cred.user, { displayName: name })
 
  const userDoc = {
    uid: cred.user.uid,
    name,
    email,
    role, // 'admin' | 'manager' | 'user'
    createdAt: serverTimestamp(),
    isActive: true,
  }
 
  await setDoc(doc(db, 'users', cred.user.uid), userDoc)
  return { ...userDoc, createdAt: new Date().toISOString() }
}
 
export const signIn = async ({ email, password }) => {
  const cred = await signInWithEmailAndPassword(auth, email, password)
  const snap = await getDoc(doc(db, 'users', cred.user.uid))
  if (!snap.exists()) throw new Error('User profile not found')
  const data = snap.data()
  return {
    ...data,
    createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
  }
}
 
export const logOut = () => signOut(auth)
 
export const fetchUserProfile = async (uid) => {
  const snap = await getDoc(doc(db, 'users', uid))
  if (!snap.exists()) return null
  const data = snap.data()
  return {
    ...data,
    createdAt: data.createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
  }
}