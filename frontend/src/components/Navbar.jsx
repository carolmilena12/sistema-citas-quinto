import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <h1 className="brand">📅 Sistema de Citas</h1>
      <div className="navbar-right">
        <span className="user-info">
          {user.nombre} <span className={`badge badge-${user.rol}`}>{user.rol}</span>
        </span>
        <button className="btn btn-outline" onClick={handleLogout}>Cerrar sesión</button>
      </div>
    </header>
  );
}
