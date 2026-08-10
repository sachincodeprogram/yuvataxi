import { Outlet } from 'react-router-dom';
import { AdminAuthProvider } from './AdminAuthContext';

export default function AdminRoot() {
  return (
    <AdminAuthProvider>
      <Outlet />
    </AdminAuthProvider>
  );
}
