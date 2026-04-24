import { collection, addDoc, getDocs, query, orderBy, limit, serverTimestamp } from 'firebase/firestore'
import { db } from './config'
 
export const logActivity = async ({ action, entityId, entityType, description, actorId, actorName }) => {
  await addDoc(collection(db, 'activity_logs'), {
    action,
    entityId,
    entityType,
    description,
    actorId,
    actorName,
    timestamp: serverTimestamp(),
  })
}
 
export const fetchActivityLogs = async (count = 50) => {
  const snap = await getDocs(
    query(collection(db, 'activity_logs'), orderBy('timestamp', 'desc'), limit(count))
  )
  return snap.docs.map(d => ({
    id: d.id,
    ...d.data(),
    timestamp: d.data().timestamp?.toDate?.()?.toISOString() || new Date().toISOString(),
  }))
}
 