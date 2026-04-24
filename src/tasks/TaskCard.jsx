import { useDispatch } from 'react-redux'
import { openTaskModal } from '../store/slices/uiSlice'
import { getPriorityStyle, getStatusStyle } from '../utils/permissions'
import { MessageCircle, Calendar, User } from 'lucide-react'
 
export default function TaskCard({ task }) {
  const dispatch = useDispatch()
  const isOverdue = task.dueDate && new Date(task.dueDate) < new Date() && task.status !== 'done'
 
  return (
    <div
      onClick={() => dispatch(openTaskModal(task))}
      className="card p-4 cursor-pointer hover:border-ink-500 hover:bg-ink-700/60 transition-all duration-200 group"
    >
      {/* Top row */}
      <div className="flex items-start justify-between gap-2 mb-3">
        <h3 className="text-sm font-medium text-ink-100 group-hover:text-white transition-colors leading-snug flex-1 min-w-0">
          {task.title}
        </h3>
        <span className={`badge shrink-0 ${getPriorityStyle(task.priority)}`}>{task.priority}</span>
      </div>
 
      {task.description && (
        <p className="text-xs text-ink-400 leading-relaxed mb-3 line-clamp-2">{task.description}</p>
      )}
 
      {task.tags?.length > 0 && (
        <div className="flex gap-1 flex-wrap mb-3">
          {task.tags.slice(0, 3).map(tag => (
            <span key={tag} className="badge bg-ink-600 text-ink-400 border border-ink-500 text-xs">#{tag}</span>
          ))}
        </div>
      )}
 
      {/* Bottom row */}
      <div className="flex items-center justify-between pt-2 border-t border-ink-700/60">
        <span className={`badge ${getStatusStyle(task.status)}`}>{task.status}</span>
 
        <div className="flex items-center gap-3 text-ink-500">
          {task.assignedToName && (
            <div className="flex items-center gap-1 text-xs">
              <User size={11} />
              <span className="max-w-20 truncate">{task.assignedToName}</span>
            </div>
          )}
          {task.dueDate && (
            <div className={`flex items-center gap-1 text-xs ${isOverdue ? 'text-rose-light' : ''}`}>
              <Calendar size={11} />
              <span>{new Date(task.dueDate).toLocaleDateString([], { month: 'short', day: 'numeric' })}</span>
            </div>
          )}
          {task.comments?.length > 0 && (
            <div className="flex items-center gap-1 text-xs">
              <MessageCircle size={11} />
              <span>{task.comments.length}</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
 