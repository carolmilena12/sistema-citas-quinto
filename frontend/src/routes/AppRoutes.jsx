import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import ProtectedRoute from './ProtectedRoute';
import MainLayout from '../components/MainLayout';
import Login from '../pages/Login';
import AdminDashboard from '../pages/AdminDashboard';
import EmployeeDashboard from '../pages/EmployeeDashboard';
import Unauthorized from '../pages/Unauthorized';

const homeByRole = { admin: '/admin', empleado: '/empleado' };

function RootRedirect() {
  const { user, isAuthenticated } = useAuth();
  return <Navigate to={isAuthenticated ? homeByRole[user.rol] : '/login'} replace />;
}

export default function AppRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route path="/no-autorizado" element={<Unauthorized />} />

      <Route element={<MainLayout />}>
        <Route element={<ProtectedRoute roles={['admin']} />}>
          <Route path="/admin" element={<AdminDashboard />} />
        </Route>
        <Route element={<ProtectedRoute roles={['empleado']} />}>
          <Route path="/empleado" element={<EmployeeDashboard />} />
        </Route>
      </Route>

      <Route path="/" element={<RootRedirect />} />
      <Route path="*" element={<RootRedirect />} />
    </Routes>
  );
}
