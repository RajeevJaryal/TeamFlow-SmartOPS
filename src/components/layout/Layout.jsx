import { Outlet } from 'react-router-dom'
import { useDispatch, useSelector } from 'react-redux'
import Sidebar from './Sidebar'
import Header from './Header'
import { closeMobileMenu } from '../../store/slices/uiSlice'

export default function Layout() {
  const dispatch = useDispatch()
  const mobileMenuOpen = useSelector((s) => s.ui.mobileMenuOpen)

  return (
    <div className="relative flex h-screen overflow-hidden bg-ink-900 text-ink-100">
      <div className="pointer-events-none fixed inset-0 bg-[radial-gradient(circle_at_top_left,rgba(124,92,252,0.20),transparent_32rem),radial-gradient(circle_at_80%_10%,rgba(46,204,113,0.10),transparent_28rem)]" />

      {mobileMenuOpen && (
        <button
          aria-label="Close menu"
          className="fixed inset-0 z-30 bg-black/60 backdrop-blur-sm lg:hidden"
          onClick={() => dispatch(closeMobileMenu())}
        />
      )}

      <Sidebar />

      <div className="relative z-10 flex min-w-0 flex-1 flex-col overflow-hidden">
        <Header />
        <main className="flex-1 overflow-y-auto px-3 py-4 sm:px-5 lg:px-7 lg:py-6">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
