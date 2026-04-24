import {
  collection, addDoc, updateDoc, deleteDoc,
  doc, getDocs, query, where, orderBy,
  serverTimestamp, getDoc,
} from 'firebase/firestore'
import { db } from './config'
import { logActivity } from './activityService'
 
const TASKS = 'tasks'
 
const serialize = (data) => ({
  ...data,
  createdAt: data.createdAt?.toDate?.()?.toISOString() || data.createdAt || new Date().toISOString(),
  updatedAt: data.updatedAt?.toDate?.()?.toISOString() || data.updatedAt || new Date().toISOString(),
  dueDate: data.dueDate || null,
})
 
export const createTask = async (taskData, actor) => {
  const payload = {
    ...taskData,
    status: 'todo',
    createdAt: serverTimestamp(),
    updatedAt: serverTimestamp(),
    createdBy: actor.uid,
    createdByName: actor.name,
    comments: [],
  }
  const ref = await addDoc(collection(db, TASKS), payload)
  await logActivity({
    action: 'TASK_CREATED',
    entityId: ref.id,
    entityType: 'task',
    description: `Created task "${taskData.title}"`,
    actorId: actor.uid,
    actorName: actor.name,
  })
  return { id: ref.id, ...payload, createdAt: new Date().toISOString(), updatedAt: new Date().toISOString() }
}
 
export const updateTask = async (taskId, updates, actor) => {
  const ref = doc(db, TASKS, taskId)
  await updateDoc(ref, { ...updates, updatedAt: serverTimestamp() })
  await logActivity({
    action: 'TASK_UPDATED',
    entityId: taskId,
    entityType: 'task',
    description: `Updated task — ${Object.keys(updates).join(', ')}`,
    actorId: actor.uid,
    actorName: actor.name,
  })
}
 
export const deleteTask = async (taskId, actor) => {
  await deleteDoc(doc(db, TASKS, taskId))
  await logActivity({
    action: 'TASK_DELETED',
    entityId: taskId,
    entityType: 'task',
    description: `Deleted task`,
    actorId: actor.uid,
    actorName: actor.name,
  })
}
 
export const fetchTasks = async (filters = {}) => {
  let q = collection(db, TASKS)
  const constraints = [orderBy('createdAt', 'desc')]
 
  if (filters.assignedTo) constraints.push(where('assignedTo', '==', filters.assignedTo))
  if (filters.status) constraints.push(where('status', '==', filters.status))
  if (filters.priority) constraints.push(where('priority', '==', filters.priority))
 
  const snap = await getDocs(query(q, ...constraints))
  return snap.docs.map(d => serialize({ id: d.id, ...d.data() }))
}
 
export const addComment = async (taskId, comment, actor) => {
  const ref = doc(db, TASKS, taskId)
  const snap = await getDoc(ref)
  const existing = snap.data()?.comments || []
  const newComment = {
    id: Date.now().toString(),
    text: comment,
    authorId: actor.uid,
    authorName: actor.name,
    createdAt: new Date().toISOString(),
  }
  await updateDoc(ref, {
    comments: [...existing, newComment],
    updatedAt: serverTimestamp(),
  })
  await logActivity({
    action: 'COMMENT_ADDED',
    entityId: taskId,
    entityType: 'task',
    description: `Added comment on task`,
    actorId: actor.uid,
    actorName: actor.name,
  })
  return newComment
}
 