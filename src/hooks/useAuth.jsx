import { useSelector } from 'react-redux'
import { can } from '../utils/permissions'
 
export const useAuth = () => {
  const { user, loading, error, initialized } = useSelector(s => s.auth)
 
  return {
    user,
    loading,
    error,
    initialized,
    isAuthenticated: !!user,
    role: user?.role || 'user',
    can: (permission) => user ? can(user.role, permission) : false,
    isAdmin: user?.role === 'admin',
    isManager: user?.role === 'manager' || user?.role === 'admin',
  }
}