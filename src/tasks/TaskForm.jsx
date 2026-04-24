import { useState, useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { addTask, editTask } from '../store/slices/tasksSlice'
import { closeTaskForm } from '../store/slices/uiSlice'
import { useAuth } from '../hooks/useAuth'
import { STATUS_OPTIONS, PRIORITY_OPTIONS } from '../utils/permissions'
import { X } from 'lucide-react'
import toast from 'react-hot-toast'
 
export default function TaskForm() {
  const dispatch = useDispatch()
  const { user, isManager } = useAuth()
  const { editingTask } = useSelector(s => s.ui)
  const { items: users } = useSelector(s => s.users)
  const isEdit = !!editingTask
 
  const [form, setForm] = useState({
    title: '',
    description: '',
    priority: 'medium',
    status: 'todo',
    assignedTo: '',
    assignedToName: '',
    dueDate: '',
    tags: '',
  })
  const [loading, setLoading] = useState(false)
 
  useEffect(() => {
    if (editingTask) {
      setForm({
        title: editingTask.title || '',
        description: editingTask.description || '',
        priority: editingTask.priority || 'medium',
        status: editingTask.status || 'todo',
        assignedTo: editingTask.assignedTo || '',
        assignedToName: editingTask.assignedToName || '',
        dueDate: editingTask.dueDate || '',
        tags: editingTask.tags?.join(', ') || '',
      })
    }
  }, [editingTask])
 
  const set = (field) => (e) => {
    const val = e.target.value
    if (field === 'assignedTo') {
      const selectedUser = users.find(u => u.uid === val)
      setForm(f => ({ ...f, assignedTo: val, assignedToName: selectedUser?.name || '' }))
    } else {
      setForm(f => ({ ...f, [field]: val }))
    }
  }
 
  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!form.title.trim()) return toast.error('Title is required')
    setLoading(true)
    try {
      const payload = {
        ...form,
        tags: form.tags.split(',').map(t => t.trim()).filter(Boolean),
      }
      if (isEdit) {
        await dispatch(editTask({ taskId: editingTask.id, updates: payload, actor: user })).unwrap()
        toast.success('Task updated')
      } else {
        await dispatch(addTask({ data: payload, actor: user })).unwrap()
        toast.success('Task created')
      }
      dispatch(closeTaskForm())
    } catch (err) {
      toast.error(err || 'Something went wrong')
    } finally {
      setLoading(false)
    }
  }
 
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={() => dispatch(closeTaskForm())} />
      <div className="relative w-full max-w-lg card p-6 animate-scale-in max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-5">
          <h2 className="font-display font-semibold text-white text-lg">
            {isEdit ? 'Edit Task' : 'New Task'}
          </h2>
          <button onClick={() => dispatch(closeTaskForm())}
            className="w-8 h-8 rounded-lg hover:bg-ink-600 flex items-center justify-center text-ink-400 hover:text-white transition-colors">
            <X size={16} />
          </button>
        </div>
 
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm text-ink-300 mb-1.5">Task Title *</label>
            <input className="input" placeholder="What needs to be done?" required
              value={form.title} onChange={set('title')} />
          </div>
 
          <div>
            <label className="block text-sm text-ink-300 mb-1.5">Description</label>
            <textarea className="input resize-none" rows={3} placeholder="More details..."
              value={form.description} onChange={set('description')} />
          </div>
 
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-sm text-ink-300 mb-1.5">Priority</label>
              <select className="input" value={form.priority} onChange={set('priority')}>
                {PRIORITY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-sm text-ink-300 mb-1.5">Status</label>
              <select className="input" value={form.status} onChange={set('status')}>
                {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
              </select>
            </div>
          </div>
 
          {isManager && (
            <div>
              <label className="block text-sm text-ink-300 mb-1.5">Assign To</label>
              <select className="input" value={form.assignedTo} onChange={set('assignedTo')}>
                <option value="">Unassigned</option>
                {users.map(u => (
                  <option key={u.uid} value={u.uid}>{u.name} ({u.role})</option>
                ))}
              </select>
            </div>
          )}
 
          <div>
            <label className="block text-sm text-ink-300 mb-1.5">Due Date</label>
            <input type="date" className="input" value={form.dueDate} onChange={set('dueDate')} />
          </div>
 
          <div>
            <label className="block text-sm text-ink-300 mb-1.5">Tags <span className="text-ink-500">(comma-separated)</span></label>
            <input className="input" placeholder="frontend, bug, urgent"
              value={form.tags} onChange={set('tags')} />
          </div>
 
          <div className="flex gap-3 pt-1">
            <button type="button" className="btn-ghost flex-1" onClick={() => dispatch(closeTaskForm())}>
              Cancel
            </button>
            <button type="submit" disabled={loading} className="btn-primary flex-1">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  {isEdit ? 'Saving...' : 'Creating...'}
                </span>
              ) : (isEdit ? 'Save Changes' : 'Create Task')}
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
 