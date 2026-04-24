import { Menu, Bell, Sparkles } from 'lucide-react'
import { useLocation } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { openMobileMenu } from '../../store/slices/uiSlice'
import { useAuth } from '../../hooks/useAuth'
import GlobalSearch from '../search/GlobalSearch'

const PAGE_TITLES = {
  '/': 'Dashboard',
  '/tasks': 'Tasks',
  '/users': 'Users',
  '/activity': 'Activity Log',
}

export default function Header() {
  const dispatch = useDispatch()
  const location = useLocation()
  const { user } = useAuth()

  const title = PAGE_TITLES[location.pathname] || 'SmartOps'
  const firstName = user?.name?.split(' ')[0] || 'User'

  return (
    <header className="sticky top-0 z-20 border-b border-white/10 bg-ink-900/70 backdrop-blur-2xl">
      <div className="flex min-h-16 items-center justify-between gap-3 px-3 sm:px-5 lg:px-7">
        <div className="flex min-w-0 items-center gap-3">
          <button
            type="button"
            onClick={() => dispatch(openMobileMenu())}
            className="btn-icon lg:hidden"
            aria-label="Open menu"
          >
            <Menu size={18} />
          </button>

          <div className="min-w-0">
            <div className="flex items-center gap-2">
              <h1 className="truncate font-display text-lg font-bold text-white sm:text-xl">
                {title}
              </h1>
              <span className="hidden rounded-full border border-accent/20 bg-accent/10 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-accent-light sm:inline-flex">
                Live
              </span>
            </div>
            <p className="truncate text-xs text-ink-400 sm:text-sm">
              Welcome back, {firstName}. Manage work with clarity.
            </p>
          </div>
        </div>

        <div className="hidden flex-1 justify-center px-6 md:flex">
          <div className="w-full max-w-xl">
            <GlobalSearch />
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button className="btn-icon hidden sm:inline-flex" title="Notifications">
            <Bell size={17} />
          </button>
          <div className="hidden items-center gap-2 rounded-2xl border border-white/10 bg-white/[0.04] px-3 py-2 md:flex">
            <Sparkles size={15} className="text-accent-light" />
            <span className="text-xs font-semibold text-ink-200">Smart workspace</span>
          </div>
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-accent/30 bg-accent/15 font-display text-sm font-bold text-accent-light shadow-lg shadow-accent/10">
            {user?.name?.charAt(0)?.toUpperCase() || 'U'}
          </div>
        </div>
      </div>

      <div className="px-3 pb-3 md:hidden">
        <GlobalSearch />
      </div>
    </header>
  )
}
