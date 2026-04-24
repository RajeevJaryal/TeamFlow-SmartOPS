import { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { loadTasks } from '../store/slices/tasksSlice'
import { loadActivityLogs } from '../store/slices/activitySlice'
import { useAuth } from '../hooks/useAuth'
import {
  CheckSquare,
  Clock,
  AlertTriangle,
  TrendingUp,
  ArrowRight,
  Zap,
  Activity,
} from 'lucide-react'
import { ACTION_LABELS, getPriorityStyle, getStatusStyle } from '../utils/permissions'

function StatCard({ icon: Icon, label, value, tone, sub }) {
  return (
    <div className="card card-hover p-5">
      <div className="mb-5 flex items-start justify-between">
        <div className={`flex h-11 w-11 items-center justify-center rounded-2xl ${tone}`}>
          <Icon size={19} />
        </div>
        {sub && <span className="rounded-full bg-white/[0.05] px-2 py-1 text-[11px] font-bold text-ink-400">{sub}</span>}
      </div>
      <p className="font-display text-3xl font-bold text-white">{value}</p>
      <p className="mt-1 text-sm font-medium text-ink-400">{label}</p>
    </div>
  )
}

export default function DashboardPage() {
  const dispatch = useDispatch()
  const { user } = useAuth()
  const { items: tasks } = useSelector((s) => s.tasks)
  const { items: logs } = useSelector((s) => s.activity)

  useEffect(() => {
    dispatch(loadTasks({}))
    dispatch(loadActivityLogs(10))
  }, [dispatch])

  const total = tasks.length
  const inProgress = tasks.filter((t) => t.status === 'in-progress').length
  const done = tasks.filter((t) => t.status === 'done').length
  const critical = tasks.filter((t) => t.priority === 'critical' && t.status !== 'done').length
  const completion = total ? Math.round((done / total) * 100) : 0
  const recentTasks = tasks.slice(0, 5)

  return (
    <div className="page-shell animate-slide-up">
      <section className="relative overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-accent/20 via-white/[0.05] to-jade/10 p-5 shadow-2xl shadow-black/20 sm:p-7">
        <div className="absolute -right-16 -top-16 h-48 w-48 rounded-full bg-accent/20 blur-3xl" />
        <div className="absolute -bottom-16 left-20 h-48 w-48 rounded-full bg-jade/10 blur-3xl" />

        <div className="relative flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.06] px-3 py-1.5 text-xs font-bold text-accent-light">
              <Zap size={14} /> Workspace Overview
            </div>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Welcome back, {user?.name?.split(' ')[0] || 'User'} 👋
            </h2>
            <p className="mt-2 max-w-2xl text-sm leading-6 text-ink-300 sm:text-base">
              Track task progress, critical work, activity logs, and team momentum from one clean dashboard.
            </p>
          </div>

          <Link to="/tasks" className="btn-primary w-full sm:w-auto">
            <Zap size={16} /> Manage Tasks
          </Link>
        </div>
      </section>

      <section className="grid grid-cols-2 gap-3 lg:grid-cols-4 lg:gap-4">
        <StatCard icon={CheckSquare} label="Total Tasks" value={total} tone="bg-accent/15 text-accent-light" sub="All" />
        <StatCard icon={Clock} label="In Progress" value={inProgress} tone="bg-amber/15 text-amber-light" sub="Active" />
        <StatCard icon={TrendingUp} label="Completed" value={done} tone="bg-jade/15 text-jade-light" sub={`${completion}%`} />
        <StatCard icon={AlertTriangle} label="Critical" value={critical} tone="bg-rose/15 text-rose-light" sub="Priority" />
      </section>

      <section className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-white">Recent Tasks</h3>
              <p className="text-sm text-ink-400">Latest work across your team</p>
            </div>
            <Link to="/tasks" className="btn-ghost px-3 py-2 text-xs">
              View all <ArrowRight size={14} />
            </Link>
          </div>

          {recentTasks.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.03] py-12 text-center">
              <CheckSquare size={36} className="mx-auto mb-3 text-ink-600" />
              <p className="text-sm font-medium text-ink-400">No tasks yet. Create your first task.</p>
            </div>
          ) : (
            <div className="space-y-3">
              {recentTasks.map((task) => (
                <div key={task.id} className="group flex items-center gap-3 rounded-3xl border border-white/10 bg-white/[0.035] p-4 transition hover:border-accent/30 hover:bg-white/[0.06]">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-accent/10 text-accent-light">
                    <CheckSquare size={17} />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-ink-100 group-hover:text-white">{task.title}</p>
                    <p className="mt-1 truncate text-xs text-ink-500">
                      {task.assignedToName ? `Assigned to ${task.assignedToName}` : 'Unassigned'}
                    </p>
                  </div>
                  <div className="hidden shrink-0 items-center gap-2 sm:flex">
                    <span className={`badge ${getPriorityStyle(task.priority)}`}>{task.priority}</span>
                    <span className={`badge ${getStatusStyle(task.status)}`}>{task.status}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card p-5 sm:p-6">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-bold text-white">Activity</h3>
              <p className="text-sm text-ink-400">Who did what</p>
            </div>
            <Link to="/activity" className="btn-ghost px-3 py-2 text-xs">
              View <ArrowRight size={14} />
            </Link>
          </div>

          {logs.length === 0 ? (
            <div className="rounded-3xl border border-dashed border-white/10 bg-white/[0.03] py-10 text-center">
              <Activity size={32} className="mx-auto mb-3 text-ink-600" />
              <p className="text-sm text-ink-400">No activity yet</p>
            </div>
          ) : (
            <div className="space-y-4">
              {logs.slice(0, 6).map((log) => (
                <div key={log.id} className="flex gap-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl bg-accent/15 text-xs font-bold text-accent-light">
                    {log.actorName?.charAt(0) || 'U'}
                  </div>
                  <div className="min-w-0 flex-1 border-b border-white/5 pb-4 last:border-0 last:pb-0">
                    <p className="text-sm leading-5 text-ink-300">
                      <span className="font-bold text-white">{log.actorName}</span>{' '}
                      {ACTION_LABELS[log.action] || log.action}
                    </p>
                    <p className="mt-1 text-xs text-ink-500">
                      {new Date(log.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  )
}
