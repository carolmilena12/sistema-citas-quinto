import { Link } from 'react-router-dom';

export default function Unauthorized() {
  return (
    <div className="login-page">
      <div className="login-card">
        <h1>⛔ Acceso denegado</h1>
        <p className="muted">No tienes permisos para ver esta página.</p>
        <Link className="btn btn-primary" to="/">Volver al inicio</Link>
      </div>
    </div>
  );
}
