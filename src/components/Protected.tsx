import { Navigate, useLocation } from 'react-router-dom'
import { useAuth } from '../state/AuthContext'

export default function Protected({ children }: { children: React.ReactNode }){
  const { user, loading } = useAuth()
  const loc = useLocation()
  if (loading) return <div className="p-6">Loading…</div>
  if (!user) return <Navigate to="/login" replace state={{ from: loc }} />
  return <>{children}</>
}
