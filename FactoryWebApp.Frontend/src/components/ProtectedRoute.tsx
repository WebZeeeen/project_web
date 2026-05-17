import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../auth';
import type { UserRole } from '../types';

export function ProtectedRoute({ roles }: { roles?: UserRole[] }) {
  const { isAuthenticated, auth } = useAuth();

  if (!isAuthenticated || !auth) {
    return <Navigate to="/login" replace />;
  }

  if (roles && !roles.includes(auth.role)) {
    return <Navigate to="/app" replace />;
  }

  return <Outlet />;
}
