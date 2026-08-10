import { Navigate, Outlet } from 'react-router-dom';
import { useAdminAuth } from '../context/AdminAuthContext';
import Spinner from '../../components/common/Spinner';

export default function ProtectedRoute() {
  const { isAuthed, initializing } = useAdminAuth();

  if (initializing) {
    return (
      <div className="grid min-h-screen place-items-center bg-slate-50">
        <Spinner className="h-8 w-8 text-brand-blue-500" />
      </div>
    );
  }

  if (!isAuthed) {
    return <Navigate to="/admin/login" replace />;
  }

  return <Outlet />;
}
