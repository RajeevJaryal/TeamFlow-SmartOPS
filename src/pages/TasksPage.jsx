import { useEffect, useState } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { loadTasks, setFilter } from '../store/slices/tasksSlice'
import { loadUsers } from '../store/slices/usersSlice'
import { openTaskForm, openTaskModal } from '../store/slices/uiSlice'
import { useAuth } from '../hooks/useAuth'
import { STATUS_OPTIONS, PRIORITY_OPTIONS, getStatusStyle, getPriorityStyle } from '../utils/permissions'
import TaskCard from '../tasks/TaskCard'
import TaskForm from '../tasks/TaskForm'
import TaskModal from '../tasks/TaskModal'
import { Plus, Filter, LayoutGrid, List, Search, X } from 'lucide-react'
 
const COLUMNS = STATUS_OPTIONS
 
export default function TasksPage() {
  const dispatch = useDispatch()
  const { user } = useAuth()
  const { items: tasks, loading, filter } = useSelector(s => s.tasks)
  const { taskFormOpen, taskModalOpen } = useSelector(s => s.ui)
  const [viewMode, setViewMode] = useState('kanban')
  const [search, setSearch] = useState('')
 
  useEffect(() => {
    dispatch(loadTasks({}))
    dispatch(loadUsers())
  }, [dispatch])
 
  const filtered = tasks.filter(t => {
    if (filter.status && t.status !== filter.status) return false
    if (filter.priority && t.priority !== filter.priority) return false
    if (search && !t.title.toLowerCase().includes(search.toLowerCase()) &&
        !t.description?.toLowerCase().includes(search.toLowerCase())) return false
    return true
  })
 
  const byStatus = (status) => filtered.filter(t => t.status === status)
 
  return (
    <div className="h-full flex flex-col gap-4 animate-slide-up">
      {/* Toolbar */}
      <div className="flex items-center gap-3 flex-wrap">
        <div className="flex items-center gap-2 bg-ink-700 border border-ink-600 rounded-xl px-3 py-2 flex-1 max-w-64">
          <Search size={14} className="text-ink-400 shrink-0" />
          <input
            className="bg-transparent text-sm text-ink-100 placeholder-ink-400 focus:outline-none w-full"
            placeholder="Search tasks..."
            value={search}
            onChange={e => setSearch(e.target.value)}
          />
          {search && (
            <button onClick={() => setSearch('')} className="text-ink-400 hover:text-ink-200">
              <X size={13} />
            </button>
          )}
        </div>
 
        <select
          className="bg-ink-700 border border-ink-600 rounded-xl px-3 py-2 text-sm text-ink-200 focus:outline-none focus:ring-1 focus:ring-accent/40"
          value={filter.priority}
          onChange={e => dispatch(setFilter({ priority: e.target.value }))}
        >
          <option value="">All Priorities</option>
          {PRIORITY_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
        </select>
 
        {viewMode === 'list' && (
          <select
            className="bg-ink-700 border border-ink-600 rounded-xl px-3 py-2 text-sm text-ink-200 focus:outline-none focus:ring-1 focus:ring-accent/40"
            value={filter.status}
            onChange={e => dispatch(setFilter({ status: e.target.value }))}
          >
            <option value="">All Status</option>
            {STATUS_OPTIONS.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
          </select>
        )}
 
        <div className="ml-auto flex items-center gap-2">
          <div className="flex bg-ink-700 border border-ink-600 rounded-xl p-1">
            <button
              onClick={() => setViewMode('kanban')}
              className={`px-3 py-1.5 rounded-lg text-sm transition-colors flex items-center gap-1.5 ${viewMode === 'kanban' ? 'bg-ink-500 text-white' : 'text-ink-400 hover:text-ink-200'}`}
            >
              <LayoutGrid size={14} /> Kanban
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`px-3 py-1.5 rounded-lg text-sm transition-colors flex items-center gap-1.5 ${viewMode === 'list' ? 'bg-ink-500 text-white' : 'text-ink-400 hover:text-ink-200'}`}
            >
              <List size={14} /> List
            </button>
          </div>
 
          <button
            onClick={() => dispatch(openTaskForm(null))}
            className="btn-primary flex items-center gap-2 text-sm"
          >
            <Plus size={15} />
            New Task
          </button>
        </div>
      </div>
 
      {/* Summary bar */}
      <div className="flex items-center gap-4 text-sm text-ink-400">
        <span>{filtered.length} tasks</span>
        {(filter.priority || filter.status || search) && (
          <button
            onClick={() => { dispatch(setFilter({ priority: '', status: '' })); setSearch('') }}
            className="flex items-center gap-1 text-accent-light hover:text-accent text-xs transition-colors"
          >
            <X size={11} /> Clear filters
          </button>
        )}
      </div>
 
      {loading ? (
        <div className="flex-1 flex items-center justify-center">
          <div className="w-8 h-8 border-2 border-accent border-t-transparent rounded-full animate-spin" />
        </div>
      ) : viewMode === 'kanban' ? (
        /* Kanban Board */
        <div className="flex gap-4 flex-1 overflow-x-auto pb-4 min-h-0">
          {COLUMNS.map(col => {
            const colTasks = byStatus(col.value)
            return (
              <div key={col.value} className="w-72 shrink-0 flex flex-col gap-3">
                <div className="flex items-center justify-between px-1">
                  <div className="flex items-center gap-2">
                    <span className={`badge ${getStatusStyle(col.value)}`}>{col.label}</span>
                    <span className="text-xs text-ink-500 font-mono">{colTasks.length}</span>
                  </div>
                </div>
                <div className="flex-1 overflow-y-auto space-y-2.5 min-h-24">
                  {colTasks.length === 0 ? (
                    <div className="border border-dashed border-ink-700 rounded-2xl p-6 text-center">
                      <p className="text-xs text-ink-600">No tasks here</p>
                    </div>
                  ) : colTasks.map(task => (
                    <TaskCard key={task.id} task={task} />
                  ))}
                </div>
              </div>
            )
          })}
        </div>
      ) : (
        /* List View */
        <div className="flex-1 overflow-y-auto card divide-y divide-ink-700">
          {filtered.length === 0 ? (
            <div className="text-center py-16 text-ink-400">
              <p>No tasks match your filters</p>
            </div>
          ) : filtered.map(task => (
            <div
              key={task.id}
              onClick={() => dispatch(openTaskModal(task))}
              className="flex items-center gap-4 p-4 hover:bg-ink-700/60 cursor-pointer transition-colors group"
            >
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-ink-100 group-hover:text-white transition-colors truncate">{task.title}</p>
                {task.assignedToName && (
                  <p className="text-xs text-ink-500 mt-0.5">{task.assignedToName}</p>
                )}
              </div>
              <div className="flex items-center gap-2 shrink-0">
                {task.dueDate && (
                  <span className={`text-xs ${new Date(task.dueDate) < new Date() && task.status !== 'done' ? 'text-rose-light' : 'text-ink-500'}`}>
                    {new Date(task.dueDate).toLocaleDateString([], { month: 'short', day: 'numeric' })}
                  </span>
                )}
                <span className={`badge ${getPriorityStyle(task.priority)}`}>{task.priority}</span>
                <span className={`badge ${getStatusStyle(task.status)}`}>{task.status}</span>
              </div>
            </div>
          ))}
        </div>
      )}
 
      {taskFormOpen && <TaskForm />}
      {taskModalOpen && <TaskModal />}
    </div>
  )
}