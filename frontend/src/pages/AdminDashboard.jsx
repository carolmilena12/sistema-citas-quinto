import { useEffect, useState } from 'react';
import { getAdminDashboard } from '../api/dashboard.api';
import StatCard from '../components/StatCard';
import CitasTable from '../components/CitasTable';

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getAdminDashboard()
      .then(setData)
      .catch((e) => setError(e.response?.data?.message || 'Error al cargar el dashboard'));
  }, []);

  if (error) return <div className="alert">{error}</div>;
  if (!data) return <p>Cargando...</p>;

  const { stats, citasRecientes, usuarios } = data;

  return (
    <>
      <h2>Dashboard del Administrador</h2>

      <section className="stats-grid">
        <StatCard icon="📆" label="Citas de hoy" value={stats.citasHoy} />
        <StatCard icon="⏳" label="Pendientes" value={stats.citasPendientes} />
        <StatCard icon="✅" label="Confirmadas" value={stats.citasConfirmadas} />
        <StatCard icon="👥" label="Empleados activos" value={stats.empleadosActivos} />
      </section>

      <section className="panel">
        <h3>Citas recientes</h3>
        <CitasTable citas={citasRecientes} />
      </section>

      <section className="panel">
        <h3>Usuarios del sistema</h3>
        <table className="table">
          <thead><tr><th>ID</th><th>Nombre</th><th>Email</th><th>Rol</th></tr></thead>
          <tbody>
            {usuarios.map((u) => (
              <tr key={u.id}>
                <td>{u.id}</td><td>{u.nombre}</td><td>{u.email}</td>
                <td><span className={`badge badge-${u.rol}`}>{u.rol}</span></td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>
    </>
  );
}
