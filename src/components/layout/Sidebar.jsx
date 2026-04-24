import { NavLink } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import {
  LayoutDashboard,
  CheckSquare,
  Users,
  Activity,
  LogOut,
  ChevronLeft,
  Zap,
  X,
} from 'lucide-react'
import { useAuth } from '../../hooks/useAuth'
import { logoutUser } from '../../store/slices/authSlice'
import { toggleSidebar, closeMobileMenu } from '../../store/slices/uiSlice'
import { getRoleBadgeStyle } from '../../utils/permissions'
import toast from 'react-hot-toast'

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/tasks', icon: CheckSquare, label: 'Tasks' },
  { to: '/activity', icon: Activity, label: 'Activity Log' },
  { to: '/users', icon: Users, label: 'Users', adminOnly: true },
]

function Brand({ compact = false }) {
  return (
    <div className={`flex items-center gap-3 ${compact ? 'justify-center' : ''}`}>
      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-accent to-accent-dark shadow-lg shadow-accent/25">
        <Zap size={18} className="text-white" />
      </div>
      {!compact && (
        <div className="min-w-0">
          <p className="font-display text-lg font-bold leading-none text-white">SmartOps</p>
          <p className="mt-1 text-[11px] font-medium uppercase tracking-wider text-ink-500">Team command</p>
        </div>
      )}
    </div>
  )
}

function NavItems({ compact = false, onClick }) {
  const { isAdmin } = useAuth()

  return (
    <nav className="flex-1 space-y-1 overflow-y-auto px-2 py-4">
      {navItems.map(({ to, icon: Icon, label, end, adminOnly }) => {
        if (adminOnly && !isAdmin) return null

        return (
          <NavLink
            key={to}
            to={to}
            end={end}
            onClick={onClick}
            title={compact ? label : undefined}
            className={({ isActive }) =>
              `group relative flex items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold transition-all duration-200 ${
                compact ? 'justify-center' : ''
              } ${
                isActive
                  ? 'border border-accent/25 bg-accent/15 text-accent-light shadow-lg shadow-accent/5'
                  : 'text-ink-400 hover:bg-white/[0.06] hover:text-white'
              }`
            }
          >
            <Icon size={18} className="shrink-0" />
            {!compact && <span>{label}</span>}
          </NavLink>
        )
      })}
    </nav>
  )
}

export default function Sidebar() {
  const dispatch = useDispatch()
  const { user } = useAuth()
  const open = useSelector((s) => s.ui.sidebarOpen)
  const mobileMenuOpen = useSelector((s) => s.ui.mobileMenuOpen)

  const handleLogout = async () => {
    await dispatch(logoutUser())
    dispatch(closeMobileMenu())
    toast.success('Logged out')
  }

  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-40 flex w-72 flex-col border-r border-white/10 bg-ink-900/95 shadow-2xl shadow-black/40 backdrop-blur-2xl transition-transform duration-300 lg:hidden ${
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex items-center justify-between border-b border-white/10 p-4">
          <Brand />
          <button onClick={() => dispatch(closeMobileMenu())} className="btn-icon">
            <X size={18} />
          </button>
        </div>

        {user && (
          <div className="mx-4 mt-4 rounded-3xl border border-white/10 bg-white/[0.04] p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-accent/15 font-display font-bold text-accent-light">
                {user.name?.charAt(0).toUpperCase() || 'U'}
              </div>
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-white">{user.name || 'User'}</p>
                <span className={`badge mt-1 ${getRoleBadgeStyle(user.role)}`}>{user.role || 'user'}</span>
              </div>
            </div>
          </div>
        )}

        <NavItems onClick={() => dispatch(closeMobileMenu())} />

        <div className="border-t border-white/10 p-4">
          <button onClick={handleLogout} className="w-full rounded-2xl px-4 py-3 text-left text-sm font-semibold text-rose-light transition hover:bg-rose/10">
            <span className="flex items-center gap-3"><LogOut size={17} /> Logout</span>
          </button>
        </div>
      </aside>

      <aside className={`relative z-20 hidden shrink-0 flex-col border-r border-white/10 bg-ink-900/70 backdrop-blur-2xl transition-all duration-300 lg:flex ${open ? 'w-72' : 'w-20'}`}>
        <div className={`border-b border-white/10 p-5 ${!open ? 'px-3' : ''}`}>
          <Brand compact={!open} />
        </div>

        <button
          onClick={() => dispatch(toggleSidebar())}
          className="absolute -right-3 top-7 z-10 flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-ink-800 text-ink-300 shadow-lg transition hover:bg-accent hover:text-white"
        >
          <ChevronLeft size={14} className={`transition-transform ${!open ? 'rotate-180' : ''}`} />
        </button>

        <NavItems compact={!open} />

        <div className="border-t border-white/10 p-3">
          {open && user && (
            <div className="mb-2 rounded-3xl border border-white/10 bg-white/[0.04] p-3">
              <p className="truncate text-sm font-bold text-white">{user.name}</p>
              <span className={`badge mt-2 ${getRoleBadgeStyle(user.role)}`}>{user.role}</span>
            </div>
          )}

          <button
            onClick={handleLogout}
            title={!open ? 'Logout' : undefined}
            className={`flex w-full items-center gap-3 rounded-2xl px-3 py-3 text-sm font-semibold text-ink-400 transition hover:bg-rose/10 hover:text-rose-light ${!open ? 'justify-center' : ''}`}
          >
            <LogOut size={17} />
            {open && 'Logout'}
          </button>
        </div>
      </aside>
    </>
  )
}
