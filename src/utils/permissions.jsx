export const ROLES = { ADMIN: 'admin', MANAGER: 'manager', USER: 'user' }
 
const PERMISSIONS = {
  admin: [
    'task:create', 'task:read', 'task:update', 'task:delete', 'task:assign',
    'user:read', 'user:manage',
    'activity:read',
    'dashboard:read',
  ],
  manager: [
    'task:create', 'task:read', 'task:update', 'task:assign',
    'user:read',
    'activity:read',
    'dashboard:read',
  ],
  user: [
    'task:create', 'task:read', 'task:update',
    'dashboard:read',
  ],
}
 
export const can = (role, permission) => {
  return PERMISSIONS[role]?.includes(permission) ?? false
}
 
export const getRoleBadgeStyle = (role) => ({
  admin: 'bg-accent/20 text-accent-light border border-accent/30',
  manager: 'bg-jade/20 text-jade-light border border-jade/30',
  user: 'bg-ink-500/40 text-ink-200 border border-ink-500/50',
}[role] || 'bg-ink-600 text-ink-300')
 
export const getPriorityStyle = (priority) => ({
  critical: 'bg-rose/20 text-rose-light border border-rose/30',
  high: 'bg-amber/20 text-amber-light border border-amber/30',
  medium: 'bg-accent/20 text-accent-light border border-accent/30',
  low: 'bg-jade/20 text-jade-light border border-jade/30',
}[priority] || 'bg-ink-600 text-ink-300')
 
export const getStatusStyle = (status) => ({
  todo: 'bg-ink-500/40 text-ink-200 border border-ink-500',
  'in-progress': 'bg-accent/20 text-accent-light border border-accent/30',
  review: 'bg-amber/20 text-amber-light border border-amber/30',
  done: 'bg-jade/20 text-jade-light border border-jade/30',
}[status] || 'bg-ink-600 text-ink-300')
 
export const STATUS_OPTIONS = [
  { value: 'todo', label: 'To Do' },
  { value: 'in-progress', label: 'In Progress' },
  { value: 'review', label: 'In Review' },
  { value: 'done', label: 'Done' },
]
 
export const PRIORITY_OPTIONS = [
  { value: 'low', label: 'Low' },
  { value: 'medium', label: 'Medium' },
  { value: 'high', label: 'High' },
  { value: 'critical', label: 'Critical' },
]
 
export const ACTION_LABELS = {
  TASK_CREATED: '✦ Created task',
  TASK_UPDATED: '✎ Updated task',
  TASK_DELETED: '✕ Deleted task',
  COMMENT_ADDED: '◆ Commented on task',
}