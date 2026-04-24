import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loadActivityLogs } from '../store/slices/activitySlice'
import { ACTION_LABELS } from '../utils/permissions'
import { Activity, CheckSquare, Pencil, Trash2, MessageCircle } from 'lucide-react'
 
const ACTION_ICONS = {
  TASK_CREATED: CheckSquare,
  TASK_UPDATED: Pencil,
  TASK_DELETED: Trash2,
  COMMENT_ADDED: MessageCircle,
}
 
const ACTION_COLORS = {
  TASK_CREATED: 'bg-jade/20 text-jade-light border-jade/30',
  TASK_UPDATED: 'bg-accent/20 text-accent-light border-accent/30',
  TASK_DELETED: 'bg-rose/20 text-rose-light border-rose/30',
  COMMENT_ADDED: 'bg-amber/20 text-amber-light border-amber/30',
}
 
function groupByDate(logs) {
  const groups = {}
  logs.forEach(log => {
    const date = new Date(log.timestamp)
    const key = date.toLocaleDateString([], { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })
    if (!groups[key]) groups[key] = []
    groups[key].push(log)
  })
  return groups
}
 
export default function ActivityPage() {
  const dispatch = useDispatch()
  const { items: logs, loading } = useSelector(s => s.activity)
 
  useEffect(() => { dispatch(loadActivityLogs(100)) }, [dispatch])
 
  const groups = groupByDate(logs)
 
  return (
    <div className="max-w-3xl mx-auto animate-slide-up space-y-5">
      <div>
        <h2 className="font-display font-bold text-xl text-white">Activity Log</h2>
        <p className="text-ink-400 text-sm mt-0.5">Full audit trail of all system actions</p>
      </div>
 
      {loading ? (
        <div className="flex justify-center py-16">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      ) : logs.length === 0 ? (
        <div className="card p-16 text-center">
          <Activity size={36} className="mx-auto mb-3 text-ink-600" />
          <p className="text-ink-400">No activity recorded yet.</p>
          <p className="text-ink-600 text-sm mt-1">Actions will appear here as users interact with the system.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {Object.entries(groups).map(([date, dateLogs]) => (
            <div key={date}>
              <div className="flex items-center gap-3 mb-3">
                <div className="h-px flex-1 bg-ink-700" />
                <span className="text-xs font-semibold text-ink-500 uppercase tracking-wider">{date}</span>
                <div className="h-px flex-1 bg-ink-700" />
              </div>
 
              <div className="space-y-2">
                {dateLogs.map(log => {
                  const Icon = ACTION_ICONS[log.action] || Activity
                  const colorClass = ACTION_COLORS[log.action] || 'bg-ink-600 text-ink-300 border-ink-500'
                  return (
                    <div key={log.id} className="card px-4 py-3.5 flex items-center gap-4 hover:border-ink-500 transition-colors">
                      <div className={`w-8 h-8 rounded-xl flex items-center justify-center border ${colorClass} shrink-0`}>
                        <Icon size={14} />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm text-ink-200">
                          <span className="font-semibold text-ink-100">{log.actorName}</span>
                          {' — '}
                          {log.description}
                        </p>
                        <p className="text-xs text-ink-500 mt-0.5">
                          {log.entityType} · {log.entityId?.slice(0, 8)}...
                        </p>
                      </div>
                      <span className="text-xs text-ink-500 shrink-0">
                        {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
 