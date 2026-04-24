import { collection, getDocs, doc, updateDoc, query, orderBy } from 'firebase/firestore'
import { db } from './config'
 
export const fetchAllUsers = async () => {
  const snap = await getDocs(query(collection(db, 'users'), orderBy('createdAt', 'desc')))
  return snap.docs.map(d => ({
    id: d.id,
    ...d.data(),
    createdAt: d.data().createdAt?.toDate?.()?.toISOString() || new Date().toISOString(),
  }))
}
 
export const updateUserRole = async (uid, role) => {
  await updateDoc(doc(db, 'users', uid), { role })
}
 
export const toggleUserActive = async (uid, isActive) => {
  await updateDoc(doc(db, 'users', uid), { isActive })
}
 