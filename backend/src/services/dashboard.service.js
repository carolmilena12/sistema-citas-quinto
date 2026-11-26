const userRepository = require('../repositories/user.repository');

// NOTA: las citas aún no están en la BD (solo usuarios), por eso los
// datos de citas son de demostración. Más adelante se reemplazan por
// un repositorio de citas sin tocar controladores ni rutas.
const citasDemo = [
  { id: 1, cliente: 'María López',  servicio: 'Consulta general', fecha: '2026-11-27', hora: '09:00', estado: 'confirmada' },
  { id: 2, cliente: 'Carlos Pérez', servicio: 'Revisión',         fecha: '2026-11-27', hora: '10:30', estado: 'pendiente' },
  { id: 3, cliente: 'Ana Torres',   servicio: 'Tratamiento',      fecha: '2026-11-27', hora: '12:00', estado: 'confirmada' },
  { id: 4, cliente: 'Luis Rojas',   servicio: 'Consulta general', fecha: '2026-11-28', hora: '08:30', estado: 'cancelada' },
];

const getAdminSummary = async () => {
  const roles = await userRepository.countByRole();
  const usuarios = await userRepository.findAll();
  const totalEmpleados = roles.find((r) => r.rol === 'empleado')?.total || 0;

  return {
    stats: {
      citasHoy: 3,
      citasPendientes: citasDemo.filter((c) => c.estado === 'pendiente').length,
      citasConfirmadas: citasDemo.filter((c) => c.estado === 'confirmada').length,
      empleadosActivos: totalEmpleados,
    },
    citasRecientes: citasDemo,
    usuarios,
  };
};

const getEmployeeSummary = async (user) => ({
  stats: { misCitasHoy: 2, pendientes: 1, completadas: 0 },
  misCitas: citasDemo.filter((c) => c.estado !== 'cancelada').slice(0, 3),
  usuario: user.nombre,
});

module.exports = { getAdminSummary, getEmployeeSummary };
