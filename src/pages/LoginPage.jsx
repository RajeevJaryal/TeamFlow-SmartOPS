import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { loginUser, clearError } from '../store/slices/authSlice'
import { useAuth } from '../hooks/useAuth'
import { Zap, Eye, EyeOff } from 'lucide-react'
import toast from 'react-hot-toast'
 
export default function LoginPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isAuthenticated, loading, error } = useAuth()
  const [form, setForm] = useState({ email: '', password: '' })
  const [showPass, setShowPass] = useState(false)
 
  useEffect(() => { if (isAuthenticated) navigate('/') }, [isAuthenticated, navigate])
  useEffect(() => { if (error) toast.error(error) }, [error])
 
  const handle = (e) => {
    e.preventDefault()
    dispatch(clearError())
    dispatch(loginUser(form))
  }
 
  return (
    <div className="min-h-screen bg-ink flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-jade/5 rounded-full blur-3xl pointer-events-none" />
 
      <div className="w-full max-w-md animate-slide-up relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-accent mx-auto flex items-center justify-center mb-4">
            <Zap size={22} className="text-white" />
          </div>
          <h1 className="font-display font-bold text-3xl text-white mb-1">SmartOps</h1>
          <p className="text-ink-400">Internal Operations Platform</p>
        </div>
 
        <div className="card p-6">
          <h2 className="font-display font-semibold text-lg text-white mb-6">Sign in to your workspace</h2>
 
          <form onSubmit={handle} className="space-y-4">
            <div>
              <label className="block text-sm text-ink-300 mb-1.5">Email address</label>
              <input
                type="email"
                required
                className="input"
                placeholder="you@company.com"
                value={form.email}
                onChange={e => setForm(f => ({ ...f, email: e.target.value }))}
              />
            </div>
 
            <div>
              <label className="block text-sm text-ink-300 mb-1.5">Password</label>
              <div className="relative">
                <input
                  type={showPass ? 'text' : 'password'}
                  required
                  className="input pr-10"
                  placeholder="••••••••"
                  value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))}
                />
                <button
                  type="button"
                  onClick={() => setShowPass(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-200 transition-colors"
                >
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
 
            <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Signing in...
                </span>
              ) : 'Sign In'}
            </button>
          </form>
        </div>
 
        <p className="text-center text-ink-400 text-sm mt-5">
          Don't have an account?{' '}
          <Link to="/register" className="text-accent-light hover:text-accent font-medium transition-colors">
            Create one
          </Link>
        </p>
      </div>
    </div>
  )}