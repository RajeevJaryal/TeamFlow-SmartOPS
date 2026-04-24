import { useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { closeTaskModal, openTaskForm } from '../store/slices/uiSlice'
import { removeTask, postComment, editTask } from '../store/slices/tasksSlice'
import { useAuth } from '../hooks/useAuth'
import { getPriorityStyle, getStatusStyle, STATUS_OPTIONS } from '../utils/permissions'
import { X, Edit2, Trash2, MessageCircle, Send, Calendar, Tag, User } from 'lucide-react'
import toast from 'react-hot-toast'
 
export default function TaskModal() {
  const dispatch = useDispatch()
  const { user, isManager } = useAuth()
  const { editingTask: task } = useSelector(s => s.ui)
  const [comment, setComment] = useState('')
  const [submitting, setSubmitting] = useState(false)
 
  if (!task) return null
 
  const canEdit = isManager || task.createdBy === user?.uid
  const canDelete = isManager || task.createdBy === user?.uid
 
  const handleDelete = async () => {
    if (!confirm('Delete this task?')) return
    await dispatch(removeTask({ taskId: task.id, actor: user })).unwrap()
    dispatch(closeTaskModal())
    toast.success('Task deleted')
  }
 
  const handleComment = async (e) => {
    e.preventDefault()
    if (!comment.trim()) return
    setSubmitting(true)
    try {
      await dispatch(postComment({ taskId: task.id, comment: comment.trim(), actor: user })).unwrap()
      setComment('')
    } catch { toast.error('Failed to post comment') }
    finally { setSubmitting(false) }
  }
 
  const handleStatusChange = async (e) => {
    const newStatus = e.target.value
    await dispatch(editTask({ taskId: task.id, updates: { status: newStatus }, actor: user })).unwrap()
    toast.success('Status updated')
  }
 
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => dispatch(closeTaskModal())} />
      <div className="relative w-full max-w-2xl card animate-scale-in flex flex-col max-h-[90vh]">
        {/* Header */}
        <div className="flex items-start justify-between p-5 border-b border-ink-700">
          <div className="flex-1 min-w-0 mr-3">
            <h2 className="font-display font-semibold text-white text-lg leading-snug">{task.title}</h2>
            <div className="flex items-center gap-2 mt-2 flex-wrap">
              <span className={`badge ${getPriorityStyle(task.priority)}`}>{task.priority}</span>
              <select
                className="bg-ink-800 border border-ink-600 rounded-lg text-xs px-2 py-1 text-ink-100 focus:outline-none focus:ring-1 focus:ring-accent/50"
                value={task.status}
                onChange={handleStatusChange}
              >
                {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>
          <div className="flex items-center gap-1.5 shrink-0">
            {canEdit && (
              <button onClick={() => { dispatch(closeTaskModal()); dispatch(openTaskForm(task)) }}
                className="w-8 h-8 rounded-lg hover:bg-ink-600 flex items-center justify-center text-ink-400 hover:text-white transition-colors">
                <Edit2 size={15} />
              </button>
            )}
            {canDelete && (
              <button onClick={handleDelete}
                className="w-8 h-8 rounded-lg hover:bg-rose/10 flex items-center justify-center text-ink-400 hover:text-rose-light transition-colors">
                <Trash2 size={15} />
              </button>
            )}
            <button onClick={() => dispatch(closeTaskModal())}
              className="w-8 h-8 rounded-lg hover:bg-ink-600 flex items-center justify-center text-ink-400 hover:text-white transition-colors">
              <X size={15} />
            </button>
          </div>
        </div>
 
        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-5">
          {/* Details grid */}
          <div className="grid grid-cols-2 gap-4">
            {task.assignedToName && (
              <div className="flex items-center gap-2 text-sm">
                <User size={14} className="text-ink-400 shrink-0" />
                <span className="text-ink-400">Assigned to</span>
                <span className="text-ink-100 font-medium">{task.assignedToName}</span>
              </div>
            )}
            {task.dueDate && (
              <div className="flex items-center gap-2 text-sm">
                <Calendar size={14} className="text-ink-400 shrink-0" />
                <span className="text-ink-400">Due</span>
                <span className="text-ink-100 font-medium">{new Date(task.dueDate).toLocaleDateString()}</span>
              </div>
            )}
            <div className="flex items-center gap-2 text-sm">
              <User size={14} className="text-ink-400 shrink-0" />
              <span className="text-ink-400">Created by</span>
              <span className="text-ink-100 font-medium">{task.createdByName}</span>
            </div>
            <div className="flex items-center gap-2 text-sm">
              <Calendar size={14} className="text-ink-400 shrink-0" />
              <span className="text-ink-400">Created</span>
              <span className="text-ink-100 font-medium">{new Date(task.createdAt).toLocaleDateString()}</span>
            </div>
          </div>
 
          {task.description && (
            <div>
              <h4 className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-2">Description</h4>
              <p className="text-ink-200 text-sm leading-relaxed bg-ink-800 rounded-xl p-3">{task.description}</p>
            </div>
          )}
 
          {task.tags?.length > 0 && (
            <div className="flex items-center gap-2 flex-wrap">
              <Tag size={13} className="text-ink-400" />
              {task.tags.map(tag => (
                <span key={tag} className="badge bg-ink-600 text-ink-200 border border-ink-500">#{tag}</span>
              ))}
            </div>
          )}
 
          {/* Comments */}
          <div>
            <h4 className="text-xs font-semibold text-ink-400 uppercase tracking-wider mb-3 flex items-center gap-1.5">
              <MessageCircle size={13} />
              Comments ({task.comments?.length || 0})
            </h4>
            <div className="space-y-3 mb-3">
              {(task.comments || []).map(c => (
                <div key={c.id} className="flex gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-accent/20 text-accent-light flex items-center justify-center text-xs font-bold shrink-0">
                    {c.authorName?.charAt(0)}
                  </div>
                  <div className="flex-1 bg-ink-800 rounded-xl p-3">
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-xs font-semibold text-ink-200">{c.authorName}</span>
                      <span className="text-xs text-ink-500">
                        {new Date(c.createdAt).toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                    <p className="text-sm text-ink-300">{c.text}</p>
                  </div>
                </div>
              ))}
              {!task.comments?.length && (
                <p className="text-ink-500 text-sm text-center py-3">No comments yet. Be the first!</p>
              )}
            </div>
 
            <form onSubmit={handleComment} className="flex gap-2">
              <input className="input flex-1 text-sm" placeholder="Add a comment..."
                value={comment} onChange={e => setComment(e.target.value)} />
              <button type="submit" disabled={submitting || !comment.trim()}
                className="btn-primary px-3 py-2 flex items-center gap-1.5 text-sm">
                <Send size={14} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  )
}