import { useEffect, useState } from 'react';
import { getEmployeeDashboard } from '../api/dashboard.api';
import StatCard from '../components/StatCard';
import CitasTable from '../components/CitasTable';

export default function EmployeeDashboard() {
  const [data, setData] = useState(null);
  const [error, setError] = useState('');

  useEffect(() => {
    getEmployeeDashboard()
      .then(setData)
      .catch((e) => setError(e.response?.data?.message || 'Error al cargar el dashboard'));
  }, []);

  if (error) return <div className="alert">{error}</div>;
  if (!data) return <p>Cargando...</p>;

  return (
    <>
      <h2>Bienvenido, {data.usuario}</h2>

      <section className="stats-grid">
        <StatCard icon="📆" label="Mis citas de hoy" value={data.stats.misCitasHoy} />
        <StatCard icon="⏳" label="Pendientes" value={data.stats.pendientes} />
        <StatCard icon="✅" label="Completadas" value={data.stats.completadas} />
      </section>

      <section className="panel">
        <h3>Mis próximas citas</h3>
        <CitasTable citas={data.misCitas} />
      </section>
    </>
  );
}
