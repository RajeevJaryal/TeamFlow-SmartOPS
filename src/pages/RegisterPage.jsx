import { useState, useEffect } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useDispatch } from 'react-redux'
import { registerUser, clearError } from '../store/slices/authSlice'
import { useAuth } from '../hooks/useAuth'
import { Zap, Eye, EyeOff, ShieldCheck } from 'lucide-react'
import toast from 'react-hot-toast'
 
export default function RegisterPage() {
  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { isAuthenticated, loading, error } = useAuth()
  const [form, setForm] = useState({ name: '', email: '', password: '', role: 'user' })
  const [showPass, setShowPass] = useState(false)
 
  useEffect(() => { if (isAuthenticated) navigate('/') }, [isAuthenticated, navigate])
  useEffect(() => { if (error) toast.error(error) }, [error])
 
  const handle = (e) => {
    e.preventDefault()
    if (form.password.length < 6) return toast.error('Password must be at least 6 characters')
    dispatch(clearError())
    dispatch(registerUser(form))
  }
 
  const roleInfo = {
    admin: { label: 'Admin', desc: 'Full access — manage users, all tasks, activity' },
    manager: { label: 'Manager', desc: 'Create & assign tasks, view all activity' },
    user: { label: 'User', desc: 'Create and manage own tasks' },
  }
 
  return (
    <div className="min-h-screen bg-ink flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute top-1/3 left-1/3 w-96 h-96 bg-accent/8 rounded-full blur-3xl pointer-events-none" />
 
      <div className="w-full max-w-md animate-slide-up relative z-10">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-accent mx-auto flex items-center justify-center mb-4">
            <Zap size={22} className="text-white" />
          </div>
          <h1 className="font-display font-bold text-3xl text-white mb-1">SmartOps</h1>
          <p className="text-ink-400">Create your account</p>
        </div>
 
        <div className="card p-6">
          <form onSubmit={handle} className="space-y-4">
            <div>
              <label className="block text-sm text-ink-300 mb-1.5">Full name</label>
              <input type="text" required className="input" placeholder="Jane Smith"
                value={form.name} onChange={e => setForm(f => ({ ...f, name: e.target.value }))} />
            </div>
 
            <div>
              <label className="block text-sm text-ink-300 mb-1.5">Email address</label>
              <input type="email" required className="input" placeholder="you@company.com"
                value={form.email} onChange={e => setForm(f => ({ ...f, email: e.target.value }))} />
            </div>
 
            <div>
              <label className="block text-sm text-ink-300 mb-1.5">Password</label>
              <div className="relative">
                <input type={showPass ? 'text' : 'password'} required className="input pr-10"
                  placeholder="Min. 6 characters" value={form.password}
                  onChange={e => setForm(f => ({ ...f, password: e.target.value }))} />
                <button type="button" onClick={() => setShowPass(v => !v)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-ink-400 hover:text-ink-200 transition-colors">
                  {showPass ? <EyeOff size={16} /> : <Eye size={16} />}
                </button>
              </div>
            </div>
 
            <div>
              <label className="block text-sm text-ink-300 mb-2">Role</label>
              <div className="grid grid-cols-3 gap-2">
                {Object.entries(roleInfo).map(([r, info]) => (
                  <button key={r} type="button" onClick={() => setForm(f => ({ ...f, role: r }))}
                    className={`p-2.5 rounded-xl border text-left transition-all ${
                      form.role === r
                        ? 'border-accent bg-accent/10 text-white'
                        : 'border-ink-600 bg-ink-800 text-ink-300 hover:border-ink-500'
                    }`}>
                    <div className="flex items-center gap-1.5 mb-1">
                      <ShieldCheck size={12} />
                      <span className="text-xs font-semibold">{info.label}</span>
                    </div>
                    <p className="text-xs text-ink-400 leading-tight">{info.desc}</p>
                  </button>
                ))}
              </div>
            </div>
 
            <button type="submit" disabled={loading} className="btn-primary w-full mt-2">
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                  Creating account...
                </span>
              ) : 'Create Account'}
            </button>
          </form>
        </div>
 
        <p className="text-center text-ink-400 text-sm mt-5">
          Already have an account?{' '}
          <Link to="/login" className="text-accent-light hover:text-accent font-medium transition-colors">Sign in</Link>
        </p>
      </div>
    </div>
  )
}
 