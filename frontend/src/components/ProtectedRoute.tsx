import { Navigate, Outlet, useLocation } from 'react-router-dom'
import { useAuth } from '../hooks/useAuth'
import type { UserRole } from '../interfaces/models'

export function ProtectedRoute({ role }: { role?: UserRole }) {
  const { user, loading } = useAuth()
  const location = useLocation()

  if (loading) {
    return <div className="loading-state"><div className="spinner" />Validando sesión...</div>
  }
  if (!user) {
    return <Navigate to="/login" replace state={{ from: location.pathname }} />
  }
  if (role && user.rol !== role) {
    return <Navigate to="/catalogo" replace />
  }
  return <Outlet />
}
