export default function CitasTable({ citas }) {
  return (
    <table className="table">
      <thead>
        <tr><th>Cliente</th><th>Servicio</th><th>Fecha</th><th>Hora</th><th>Estado</th></tr>
      </thead>
      <tbody>
        {citas.map((c) => (
          <tr key={c.id}>
            <td>{c.cliente}</td>
            <td>{c.servicio}</td>
            <td>{c.fecha}</td>
            <td>{c.hora}</td>
            <td><span className={`badge badge-${c.estado}`}>{c.estado}</span></td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
