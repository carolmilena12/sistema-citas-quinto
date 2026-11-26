import { useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const homeByRole = { admin: '/admin', empleado: '/empleado' };

export default function Login() {
  const { login, isAuthenticated, user } = useAuth();
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  if (isAuthenticated) return <Navigate to={homeByRole[user.rol]} replace />;

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);
    try {
      const loggedUser = await login(email, password);
      navigate(homeByRole[loggedUser.rol], { replace: true });
    } catch (err) {
      setError(err.response?.data?.message || 'No se pudo conectar con el servidor');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit}>
        <h1>📅 Sistema de Citas</h1>
        <p className="muted">Inicia sesión para continuar</p>

        {error && <div className="alert">{error}</div>}

        <label>Correo electrónico</label>
        <input type="email" value={email} onChange={(e) => setEmail(e.target.value)}
               placeholder="correo@ejemplo.com" required />

        <label>Contraseña</label>
        <input type="password" value={password} onChange={(e) => setPassword(e.target.value)}
               placeholder="••••••••" required />

        <button className="btn btn-primary" disabled={loading}>
          {loading ? 'Ingresando...' : 'Ingresar'}
        </button>

        <div className="demo-box">
          <strong>Cuentas de prueba</strong>
          <div>admin@citas.com / Admin123*</div>
          <div>empleado@citas.com / Empleado123*</div>
        </div>
      </form>
    </div>
  );
}
